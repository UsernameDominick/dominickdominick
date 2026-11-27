// tapping "random" in the nav four times in a row opens /quiz/
// any other click starts the count over
(function () {
	const key = "quizTaps";
	const needed = 4;
	const randomLinks = '.navLinks a[href="/random/"]';

	function getTaps() {
		try {
			return Number(sessionStorage.getItem(key)) || 0;
		} catch {
			return 0;
		}
	}

	function setTaps(taps) {
		try {
			sessionStorage.setItem(key, String(taps));
		} catch {
			// storage is blocked, so taps can't be counted across pages
		}
	}

	document.addEventListener("click", function (event) {
		const target = event.target instanceof Element ? event.target : null;
		const link = target && target.closest(randomLinks);
		const plain = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

		if (!link || !plain) {
			setTaps(0);
			return;
		}

		const taps = getTaps() + 1;
		if (taps < needed) {
			setTaps(taps);
			return;
		}

		setTaps(0);
		event.preventDefault();
		location.href = "/quiz/";
	});
})();
