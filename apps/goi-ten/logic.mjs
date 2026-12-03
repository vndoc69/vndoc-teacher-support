export const STORAGE_VERSION = 1;

export function normalizeNames(value) {
  const lines = Array.isArray(value) ? value : String(value || '').split(/\r?\n/);
  return lines.map(name => String(name).trim().replace(/\s+/g, ' ')).filter(Boolean);
}

export function makeStudents(names, idFactory = () => crypto.randomUUID()) {
  return normalizeNames(names).map(name => ({id: idFactory(), name}));
}

export function randomIndex(length, randomValues = array => crypto.getRandomValues(array)) {
  if (!Number.isInteger(length) || length < 1) throw new RangeError('Danh sách chọn phải có ít nhất một học sinh.');
  const range = 0x100000000;
  const limit = range - (range % length);
  const values = new Uint32Array(1);
  do randomValues(values); while (values[0] >= limit);
  return values[0] % length;
}

export function selectableStudents(students, {calledIds = [], skippedIds = [], noRepeat = true} = {}) {
  const called = new Set(calledIds);
  const skipped = new Set(skippedIds);
  return students.filter(student => !skipped.has(student.id) && (!noRepeat || !called.has(student.id)));
}

export function pickStudent(students, options = {}, randomValues) {
  const pool = selectableStudents(students, options);
  if (!pool.length) return null;
  return pool[randomIndex(pool.length, randomValues)];
}

export function buildGroups(students, requestedCount = 2) {
  if (!Array.isArray(students) || !students.length) return [];
  const count = Math.max(1, Math.min(students.length, Math.trunc(Number(requestedCount)) || 2, 8));
  const groups = Array.from({length: count}, (_, index) => ({
    id: `group-${index + 1}`,
    name: `Nhóm ${index + 1}`,
    members: []
  }));
  students.forEach((student, index) => groups[index % count].members.push(student));
  return groups;
}

export function parseSimpleCsv(text) {
  const source = String(text || '').replace(/^\uFEFF/, '');
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (char === '"') {
      if (quoted && source[i + 1] === '"') { cell += '"'; i++; }
      else quoted = !quoted;
    } else if (char === ',' && !quoted) {
      row.push(cell); cell = '';
    } else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && source[i + 1] === '\n') i++;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += char;
  }
  row.push(cell); rows.push(row);
  const first = String(rows[0]?.[0] || '').trim().toLowerCase();
  const start = ['name', 'student', 'student name', 'họ tên', 'họ và tên', 'tên học sinh'].includes(first) ? 1 : 0;
  return normalizeNames(rows.slice(start).map(columns => columns.find(value => String(value).trim()) || ''));
}

export function createHistoryEntry(student, status = 'called', date = new Date()) {
  return {
    id: `${date.getTime()}-${student.id}`,
    studentId: student.id,
    name: student.name,
    status,
    timestamp: date.toISOString()
  };
}

export function restoreState(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const students = Array.isArray(raw.students)
    ? raw.students.filter(item => item && typeof item.id === 'string' && typeof item.name === 'string' && item.name.trim()).map(item => ({id: item.id, name: item.name.trim()}))
    : [];
  const groupCount = Math.max(2, Math.min(8, Math.trunc(Number(raw.groupCount)) || 2));
  const groupPick = raw.groupPick === 'group' ? 'group' : 'student';
  const ids = new Set([...students.map(student => student.id), ...buildGroups(students, groupCount).map(group => group.id)]);
  return {
    version: STORAGE_VERSION,
    className: String(raw.className || '').slice(0, 60),
    students,
    calledIds: Array.isArray(raw.calledIds) ? raw.calledIds.filter(id => ids.has(id)) : [],
    skippedIds: Array.isArray(raw.skippedIds) ? raw.skippedIds.filter(id => ids.has(id)) : [],
    history: Array.isArray(raw.history) ? raw.history.filter(entry => entry && ids.has(entry.studentId)).slice(-300) : [],
    noRepeat: raw.noRepeat !== false,
    soundOn: raw.soundOn !== false,
    mode: ['basic', 'question', 'challenge', 'group'].includes(raw.mode) ? raw.mode : 'basic',
    question: String(raw.question || '').slice(0, 300),
    groupCount,
    groupPick
  };
}

export function wheelTargetAngle(index, count, currentAngle = 0, turns = 6) {
  if (!Number.isInteger(index) || index < 0 || index >= count) throw new RangeError('Vị trí vòng quay không hợp lệ.');
  const sector = (Math.PI * 2) / count;
  const desired = -index * sector;
  const twoPi = Math.PI * 2;
  const delta = ((desired - currentAngle) % twoPi + twoPi) % twoPi;
  return currentAngle + Math.max(1, turns) * twoPi + delta;
}
