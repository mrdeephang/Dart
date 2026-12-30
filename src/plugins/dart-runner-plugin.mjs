import { h } from 'astro-expressive-code/hast';

/**
 * Expressive Code plugin that wraps runnable `dart live` blocks
 * in a `<dart-runner>` custom element with an on-demand DartPad toggle bar.
 */
export function dartRunnerPlugin() {
  return {
    name: 'dart-runner-plugin',
    hooks: {
      postprocessRenderedBlock: ({ codeBlock, renderData }) => {
        if (codeBlock.language !== 'dart') return;
        if (!codeBlock.metaOptions.getBoolean('live')) return;

        renderData.blockAst = h('dart-runner', {}, [
          renderData.blockAst,
          h('div', { class: 'dart-runner-bar' }, [
            h('span', { class: 'dart-runner-meta' }, [
              h('span', { class: 'dart-runner-dot', 'aria-hidden': 'true' }),
              'Interactive DartPad',
            ]),
            h('div', { class: 'dart-runner-actions' }, [
              h(
                'button',
                {
                  type: 'button',
                  class: 'dart-runner-btn dart-runner-btn--primary',
                  'data-dart-run': '',
                },
                '▶ Run in DartPad',
              ),
            ]),
          ]),
        ]);
      },
    },
  };
}
