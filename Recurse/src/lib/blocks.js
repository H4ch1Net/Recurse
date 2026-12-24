/** Lines of a solution worth arranging: no blank lines, no comment-only lines. */
export const solutionLines = (code) => String(code || '').split('\n').filter((line) => line.trim() && !/^\s*(#|\/\/)/.test(line))
export const MAX_BLOCKS = 18
