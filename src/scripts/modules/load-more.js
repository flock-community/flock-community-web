// "Load more" (replaces Finsweet cmsload load-under): the remaining items are rendered in a
// <template data-load-more-items> next to the list; clicking [data-load-more] appends them.
export function initLoadMore() {
  document.querySelectorAll('[data-load-more]').forEach((button) => {
    const list = document.getElementById(button.dataset.loadMore);
    const template = document.querySelector(`template[data-load-more-items="${button.dataset.loadMore}"]`);
    if (!list || !template) return;
    button.addEventListener('click', (e) => {
      e.preventDefault();
      list.append(template.content.cloneNode(true));
      template.remove();
      button.hidden = true;
    });
  });
}
