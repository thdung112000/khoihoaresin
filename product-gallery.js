document.querySelectorAll('.product-gallery').forEach(gallery => {
  const photos = [...gallery.querySelectorAll(':scope > img')];
  if (photos.length < 2) return;

  const stage = document.createElement('div');
  stage.className = 'gallery-stage';
  stage.append(...photos);
  const thumbnails = document.createElement('div');
  thumbnails.className = 'gallery-thumbnails';
  const count = document.createElement('span');
  count.className = 'gallery-count';
  count.setAttribute('aria-live', 'polite');
  let current = 0;

  function show(index) {
    current = (index + photos.length) % photos.length;
    photos.forEach((photo, i) => {
      photo.hidden = i !== current;
      thumbnails.children[i].setAttribute('aria-pressed', String(i === current));
    });
    count.textContent = `${current + 1} / ${photos.length}`;
  }

  photos.forEach((photo, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-thumb';
    button.setAttribute('aria-label', `Xem ảnh ${index + 1}: ${photo.alt}`);
    const thumbnail = photo.cloneNode();
    thumbnail.hidden = false;
    thumbnail.alt = '';
    button.append(thumbnail);
    button.addEventListener('click', () => show(index));
    thumbnails.append(button);
  });

  for (const [direction, label, symbol, offset] of [
    ['prev', 'Ảnh trước', '‹', -1],
    ['next', 'Ảnh tiếp theo', '›', 1]
  ]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `gallery-step gallery-${direction}`;
    button.setAttribute('aria-label', label);
    button.textContent = symbol;
    button.addEventListener('click', () => show(current + offset));
    stage.append(button);
  }

  stage.append(count);
  gallery.classList.add('has-thumbnails');
  gallery.append(stage, thumbnails);
  show(0);
});
