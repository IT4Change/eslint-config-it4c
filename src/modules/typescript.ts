import { configs as tseslintConfigs } from 'typescript-eslint'

import type { Linter } from 'eslint'

// Deliberately excludes `**/*.vue`: type-aware linting needs `projectService`, which
// SFCs only get once the consumer's tsconfig includes them. The `vue2`/`vue3` modules
// cover `.vue` with the non-type-aware `vueTsConfigs.strict` instead — keep both sides
// in sync, a file extension that neither module claims ends up with the core rules but
// without their @typescript-eslint counterparts.
const config: Linter.Config[] = [
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts'],
    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },
  },
  ...(
    [
      ...tseslintConfigs.strictTypeChecked,
      ...tseslintConfigs.stylisticTypeChecked,
    ] as Linter.Config[]
  ).map((cfg) => ({
    ...cfg,
    files: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts'],
  })),
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts'],
    rules: {
      '@typescript-eslint/no-deprecated': 'off', // duplicate of import-x/no-deprecated
      // Empty functions are mostly deliberate no-ops (mocks, callbacks, empty migrations)
      '@typescript-eslint/no-empty-function': 'off',
      // Mixing `return value` and a bare `return`/fall-through hides an implicit `undefined`
      '@typescript-eslint/consistent-return': 'error',
      '@typescript-eslint/consistent-type-definitions': 'error',
      '@typescript-eslint/consistent-type-exports': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/default-param-last': 'error',
      '@typescript-eslint/explicit-module-boundary-types': 'error',
      '@typescript-eslint/method-signature-style': 'error',
      '@typescript-eslint/no-floating-promises': ['error', { ignoreVoid: true }],
      '@typescript-eslint/no-import-type-side-effects': 'error',
      '@typescript-eslint/no-loop-func': 'error',
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/no-unnecessary-parameter-property-assignment': 'error',
      '@typescript-eslint/no-unnecessary-qualifier': 'error',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      // Unlike the core rule, also covers members declared with TypeScript's `private`
      '@typescript-eslint/no-unused-private-class-members': 'error',
      '@typescript-eslint/no-use-before-define': 'error',
      // Comes with stylisticTypeChecked and contradicts no-non-null-assertion from strictTypeChecked:
      // it rewrites `x as T` into `x!`, which that rule forbids, so code can satisfy only one.
      // no-non-null-assertion is the one that keeps the null check visible.
      '@typescript-eslint/non-nullable-type-assertion-style': 'off',
      '@typescript-eslint/no-useless-empty-export': 'error',
      // Implicit enum values shift when members are reordered, breaking persisted values
      '@typescript-eslint/prefer-enum-initializers': 'error',
      '@typescript-eslint/prefer-find': 'error',
      '@typescript-eslint/prefer-for-of': 'error',
      '@typescript-eslint/prefer-includes': 'error',
      '@typescript-eslint/prefer-nullish-coalescing': 'error',
      '@typescript-eslint/prefer-optional-chain': 'error',
      '@typescript-eslint/prefer-readonly': 'error',
      '@typescript-eslint/prefer-regexp-exec': 'error',
      '@typescript-eslint/prefer-string-starts-ends-with': 'error',
      '@typescript-eslint/promise-function-async': 'error',
      '@typescript-eslint/require-array-sort-compare': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
      'consistent-return': 'off',
      'default-param-last': 'off',
      'no-loop-func': 'off',
      'no-shadow': 'off',
      'no-unused-private-class-members': 'off',
      'no-use-before-define': 'off',
    },
  },
]

export default config
