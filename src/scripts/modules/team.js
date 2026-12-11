// Team grid shuffle (/werken-bij): same algorithm as the original jQuery snippet, then keep
// only the first N members. <div data-team-shuffle="7"> <div class="hero-team_collection-item">…
export function initTeamShuffle() {
  document.querySelectorAll('[data-team-shuffle]').forEach((list) => {
    const keep = Number(list.dataset.teamShuffle);
    const cards = [...list.children];
    for (let i = 0; i < cards.length; i++) {
      const target = Math.floor(Math.random() * cards.length - 1) + 1;
      const target2 = Math.floor(Math.random() * cards.length - 1) + 1;
      if (target !== target2) cards[target].before(cards[target2]);
    }
    [...list.children].slice(keep).forEach((card) => card.remove());
  });
}
