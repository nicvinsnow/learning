/*
  Reusable quiz + term-explorer components.

  Quiz markup:
    <div class="quiz" data-answer="2">            (0-based index of the correct .opt)
      <p class="q">Question text</p>
      <div class="opts"><button class="opt">A</button> ...</div>
      <p class="why">Explanation shown after answering.</p>
    </div>
    <p class="score" data-quiz-score></p>          (optional running score)

  Term explorer markup:
    <button class="term" data-term="id">...</button>
    <div class="term-panel" data-term-panel></div>
    <template data-term-text="id">HTML explanation</template>
*/
(function () {
  const quizzes = Array.from(document.querySelectorAll('.quiz'));
  let answered = 0, correct = 0;
  const scoreEl = document.querySelector('[data-quiz-score]');
  const updateScore = () => {
    if (scoreEl) scoreEl.textContent = answered
      ? `First-try score: ${correct} / ${answered} answered (of ${quizzes.length})`
      : '';
  };
  quizzes.forEach((quiz) => {
    const answer = Number(quiz.dataset.answer);
    const opts = Array.from(quiz.querySelectorAll('button.opt'));
    opts.forEach((btn, i) => {
      btn.type = 'button';
      btn.addEventListener('click', () => {
        if (quiz.classList.contains('done')) return;
        quiz.classList.add('done');
        answered++;
        if (i === answer) correct++;
        opts.forEach((b, j) => {
          b.disabled = true;
          if (j === answer) b.classList.add('right');
          else if (j === i) b.classList.add('wrong');
        });
        updateScore();
      });
    });
  });
  updateScore();

  const panel = document.querySelector('[data-term-panel]');
  const terms = Array.from(document.querySelectorAll('button.term[data-term]'));
  terms.forEach((btn) => {
    btn.type = 'button';
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => {
      const tpl = document.querySelector(`template[data-term-text="${btn.dataset.term}"]`);
      if (!panel || !tpl) return;
      terms.forEach((t) => t.setAttribute('aria-pressed', String(t === btn)));
      panel.innerHTML = tpl.innerHTML;
    });
  });
})();
