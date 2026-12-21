(function () {
    const MOBILE_QUERY = '(max-width: 768px)';

    function layoutTimeline(timeline) {
        const items = [...timeline.querySelectorAll('.timeline-item')];
        const mobile = window.matchMedia(MOBILE_QUERY).matches;

        items.forEach(item => {
            item.style.top = '';
            item.style.position = '';
            item.style.width = '';
            item.style.left = '';
            item.style.right = '';
        });
        timeline.style.height = '';

        if (mobile || items.length === 0) return;

        const gap = 40;
        let maxBottom = 0;

        items.forEach((item, index) => {
            item.style.position = 'absolute';
            item.style.width = 'calc(50% - 28px)';
            if (index % 2 === 0) {
                item.style.left = '0';
                item.style.right = 'auto';
            } else {
                item.style.left = 'auto';
                item.style.right = '0';
            }
            let top = 0;

            if (index > 0) {
                const previous = items[index - 1];
                const previousTop = parseFloat(previous.style.top) || 0;
                top = previousTop + previous.offsetHeight * 0.5;

                if (index >= 2) {
                    const sameSide = items[index - 2];
                    const sameSideBottom = (parseFloat(sameSide.style.top) || 0) + sameSide.offsetHeight + gap;
                    top = Math.max(top, sameSideBottom);
                }
            }

            item.style.top = top + 'px';
            maxBottom = Math.max(maxBottom, top + item.offsetHeight);
        });

        timeline.style.height = maxBottom + 'px';
    }

    function layoutAll() {
        document.querySelectorAll('.timeline').forEach(layoutTimeline);
    }

    window.addEventListener('load', layoutAll);
    window.addEventListener('resize', layoutAll);
    document.addEventListener('DOMContentLoaded', layoutAll);

    document.querySelectorAll('.timeline img').forEach(img => {
        if (!img.complete) img.addEventListener('load', layoutAll);
    });
})();
