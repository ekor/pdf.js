class FlashcardManager {
  constructor({
    flashcardsView,
    addFlashcardButton,
    saveFlashcardsButton,
    exportAnkiButton,
    downloadManager,
  }) {
    this.flashcardsView = flashcardsView;
    this.addFlashcardButton = addFlashcardButton;
    this.saveFlashcardsButton = saveFlashcardsButton;
    this.exportAnkiButton = exportAnkiButton;
    this.downloadManager = downloadManager;
    this.flashcards = [];

    this.addFlashcardButton.addEventListener(
      "click",
      this.addFlashcard.bind(this)
    );
    this.saveFlashcardsButton.addEventListener(
      "click",
      this.saveFlashcards.bind(this)
    );
    this.exportAnkiButton.addEventListener(
      "click",
      this.exportToAnki.bind(this)
    );
  }

  addFlashcard() {
    const front = this.flashcardsView.querySelector("#flashcardFront").value;
    const back = this.flashcardsView.querySelector("#flashcardBack").value;

    if (front && back) {
      this.flashcards.push({ front, back });
      this.render();
      this.flashcardsView.querySelector("#flashcardFront").value = "";
      this.flashcardsView.querySelector("#flashcardBack").value = "";
    }
  }

  render() {
    const flashcardList = this.flashcardsView.querySelector("#flashcard-list");
    flashcardList.innerHTML = "";

    for (const card of this.flashcards) {
      const cardElement = document.createElement("div");
      cardElement.className = "flashcard";
      cardElement.innerHTML = `<p><strong>Front:</strong> ${card.front}</p><p><strong>Back:</strong> ${card.back}</p>`;
      flashcardList.appendChild(cardElement);
    }
  }

  saveFlashcards() {
    const data = JSON.stringify(this.flashcards, null, 2);
    this.downloadManager.downloadData(
      new Blob([data], { type: "application/json" }),
      "flashcards.json"
    );
  }

  exportToAnki() {
    const data = this.flashcards
      .map(card => `${card.front};${card.back}`)
      .join("\n");
    this.downloadManager.downloadData(
      new Blob([data], { type: "text/csv" }),
      "flashcards.csv"
    );
  }
}

export { FlashcardManager };
