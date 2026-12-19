import pluginVue from 'eslint-plugin-vue'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

export default defineConfigWithVueTs(
  { ignores: ['dist/**', 'node_modules/**'] },
  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
  skipFormatting,
  {
    rules: {
      // Translation keys are built at runtime, e.g. t(`planet.${id}` as any)
      '@typescript-eslint/no-explicit-any': 'off',
      'vue/multi-word-component-names': ['error', { ignores: ['Badge', 'Modal', 'Starfield'] }],
    },
  },
)
