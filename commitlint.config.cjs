module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Align with Prettier printWidth (120)
    'header-max-length': [2, 'always', 120],
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'build', 'ci', 'chore', 'revert'],
    ],
  },
};
