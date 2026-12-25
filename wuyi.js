/*!
 * Based on https://github.com/bgu436475-ops/wuyi-desktop-pet
 * src/pet/renderer.ts · Canvas poses adapted for this portfolio.
 * MIT License
 * 
 * Copyright (c) 2026 Wuyi Desktop Pet Contributors
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
(() => {
  'use strict';
  const button = document.getElementById('wuyi');
  const canvas = button && button.querySelector('canvas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const scale = Math.min(canvas.width, canvas.height) / 48;
  const center = Math.round((canvas.width - 48 * scale) / 2);

  const COLORS = {
    outline: "#38291f",
    fur: "#9a704b",
    stripe: "#4b382c",
    eye: "#c8d38a",
    white: "#f2eadb",
    collar: "#b92f3c",
    nose: "#855044",
    food: "#d8954a",
  };

  function rect(
    context,
    color,
    x,
    y,
    width,
    height,
  ) {
    context.fillStyle = color;
    context.fillRect(x, y, width, height);
  }

  function drawFace(context, x, y, expression) {
    rect(context, COLORS.outline, x, y, 24, 20);
    rect(context, COLORS.fur, x + 2, y + 2, 20, 16);
    rect(context, COLORS.outline, x + 1, y - 3, 7, 8);
    rect(context, COLORS.outline, x + 16, y - 3, 7, 8);
    rect(context, COLORS.stripe, x + 10, y + 2, 3, 5);
    rect(context, COLORS.stripe, x + 4, y + 3, 3, 3);
    rect(context, COLORS.stripe, x + 17, y + 3, 3, 3);

    if (expression === "open" || expression === "wide") {
      const eyeSize = expression === "wide" ? 6 : 5;
      rect(context, COLORS.eye, x + 5, y + 7, eyeSize, eyeSize);
      rect(context, COLORS.eye, x + 15, y + 7, eyeSize, eyeSize);
      rect(context, COLORS.outline, x + 7, y + 8, 1, expression === "wide" ? 4 : 3);
      rect(context, COLORS.outline, x + 17, y + 8, 1, expression === "wide" ? 4 : 3);
    } else {
      const eyeY = expression === "blink" ? y + 10 : y + 9;
      rect(context, COLORS.outline, x + 5, eyeY, 5, 1);
      rect(context, COLORS.outline, x + 15, eyeY, 5, 1);
    }

    rect(context, COLORS.white, x + 8, y + 13, 9, 5);
    rect(context, COLORS.nose, x + 11, y + 13, 3, 2);
  }

  function drawStanding(context, expression = "open") {
    rect(context, COLORS.outline, 9, 22, 30, 19);
    rect(context, COLORS.fur, 11, 24, 26, 15);
    rect(context, COLORS.stripe, 12, 28, 4, 2);
    rect(context, COLORS.stripe, 33, 30, 4, 2);
    drawFace(context, 12, 8, expression);
    rect(context, COLORS.collar, 13, 27, 22, 3);
    if (expression === "happy") {
      rect(context, COLORS.outline, 37, 22, 6, 3);
      rect(context, COLORS.fur, 39, 17, 4, 7);
    }
  }

  function drawStep(context) {
    rect(context, COLORS.outline, 8, 23, 31, 17);
    rect(context, COLORS.fur, 10, 25, 27, 13);
    rect(context, COLORS.fur, 11, 37, 6, 7);
    rect(context, COLORS.fur, 31, 38, 6, 6);
    drawFace(context, 12, 9, "open");
    rect(context, COLORS.collar, 13, 28, 22, 3);
  }

  function drawSitting(context) {
    rect(context, COLORS.outline, 14, 23, 22, 20);
    rect(context, COLORS.fur, 16, 25, 18, 16);
    rect(context, COLORS.outline, 8, 33, 12, 9);
    rect(context, COLORS.fur, 10, 34, 9, 6);
    rect(context, COLORS.stripe, 17, 29, 3, 7);
    drawFace(context, 12, 8, "open");
    rect(context, COLORS.collar, 13, 27, 22, 3);
  }

  function drawCurled(context, dozing) {
    const bodyY = dozing ? 27 : 26;
    const headY = dozing ? 20 : 19;
    rect(context, COLORS.outline, 7, bodyY, 34, 15);
    rect(context, COLORS.fur, 9, bodyY + 2, 30, 11);
    rect(context, COLORS.stripe, 10, bodyY + 3, 4, 2);
    rect(context, COLORS.stripe, 15, bodyY + 6, 3, 2);
    rect(context, COLORS.outline, 27, headY, 13, 11);
    rect(context, COLORS.fur, 29, headY + 2, 9, 7);
    rect(context, COLORS.outline, 30, headY + 5, 3, 1);
    rect(context, COLORS.white, 33, headY + 6, 5, 3);
    rect(context, COLORS.collar, 27, headY + 9, 11, 2);
    if (dozing) {
      rect(context, COLORS.outline, 41, 15, 4, 1);
      rect(context, COLORS.outline, 43, 13, 2, 1);
    }
  }

  function drawPounce(context) {
    rect(context, COLORS.outline, 4, 25, 32, 13);
    rect(context, COLORS.fur, 6, 27, 28, 9);
    rect(context, COLORS.outline, 1, 35, 14, 4);
    rect(context, COLORS.fur, 29, 35, 17, 4);
    rect(context, COLORS.stripe, 8, 27, 4, 3);
    drawFace(context, 24, 10, "open");
    rect(context, COLORS.collar, 25, 29, 22, 3);
  }

  function drawStartle(context) {
    rect(context, COLORS.outline, 10, 21, 28, 17);
    rect(context, COLORS.fur, 12, 23, 24, 13);
    rect(context, COLORS.outline, 5, 11, 5, 23);
    rect(context, COLORS.fur, 7, 13, 3, 19);
    rect(context, COLORS.fur, 12, 36, 6, 8);
    rect(context, COLORS.fur, 30, 36, 6, 8);
    drawFace(context, 12, 5, "wide");
    rect(context, COLORS.collar, 13, 24, 22, 3);
  }

  function drawHeld(context) {
    rect(context, COLORS.outline, 13, 19, 22, 24);
    rect(context, COLORS.fur, 15, 21, 18, 20);
    rect(context, COLORS.fur, 11, 39, 7, 8);
    rect(context, COLORS.fur, 30, 39, 7, 8);
    drawFace(context, 12, 5, "wide");
    rect(context, COLORS.collar, 13, 24, 22, 3);
  }

  function drawPose(context, pose) {
    switch (pose) {
      case "stand":
        drawStanding(context);
        break;
      case "blink":
        drawStanding(context, "blink");
        break;
      case "step":
        drawStep(context);
        break;
      case "sit":
        drawSitting(context);
        break;
      case "paw":
        drawSitting(context);
        rect(context, COLORS.fur, 34, 25, 8, 5);
        break;
      case "curl":
        drawCurled(context, false);
        break;
      case "doze":
        drawCurled(context, true);
        break;
      case "pounce":
        drawPounce(context);
        break;
      case "startle":
        drawStartle(context);
        break;
      case "held":
        drawHeld(context);
        break;
      case "eat":
        drawSitting(context);
        rect(context, COLORS.food, 37, 35, 7, 4);
        rect(context, COLORS.food, 42, 33, 3, 8);
        break;
      case "happy":
        drawStanding(context, "happy");
        break;
    }
  }

  let timer;
  let onScreen = true;
  let facingLeft = false;
  let near = false;
  let celebrating = false;

  // An integer scale and translation keep the tabby's edges sharp.
  function paint(pose, dx = 0, dy = 0, heart = false) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    const x = center + (facingLeft ? 48 - dx : dx) * scale;
    ctx.translate(Math.round(x), Math.round(dy * scale));
    ctx.scale(facingLeft ? -scale : scale, scale);
    drawPose(ctx, pose);
    if (heart) {
      rect(ctx, COLORS.collar, 37, 3, 3, 2);
      rect(ctx, COLORS.collar, 41, 3, 3, 2);
      rect(ctx, COLORS.collar, 37, 5, 7, 2);
      rect(ctx, COLORS.collar, 38, 7, 5, 1);
      rect(ctx, COLORS.collar, 39, 8, 3, 1);
      rect(ctx, COLORS.collar, 40, 9, 1, 1);
    }
    ctx.restore();
  }
  function play(frames, after) {
    clearTimeout(timer);
    if (!onScreen || document.hidden) return;
    let i = 0;
    function tick() {
      const [ms, ...pose] = frames[i++];
      paint(...pose);
      timer = setTimeout(i === frames.length ? after : tick, ms);
    }
    tick();
  }
  function idle() {
    celebrating = false;
    clearTimeout(timer);
    if (motion?.matches) {
      paint('sit');
      return;
    }
    play([[3300, 'sit'], [880, 'stand'], [130, 'blink'], [950, 'stand'],
          [3100, 'sit'], [225, 'paw'], [540, 'sit']], idle);
  }
  function greet(left) {
    if (motion?.matches || celebrating) return;
    facingLeft = left;
    play([[140, 'startle'], [125, 'step', 1], [330, 'pounce', 3],
          [110, 'step', 1], [480, 'paw']], idle);
  }
  button.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    const bounds = canvas.getBoundingClientRect();
    near = true;
    greet(event.clientX < bounds.left + bounds.width/2);
  });
  button.addEventListener('pointerleave', () => {
    near = false;
    if (!celebrating && !motion?.matches) idle();
  });
  button.addEventListener('focus', () => {
    if (!near && button.matches(':focus-visible')) greet(false);
  });
  // Native <button> click covers touch, mouse, Enter and Space, without
  // pointer capture or interfering with scrolling and the site's own caption.
  button.addEventListener('click', () => {
    celebrating = true;
    if (motion?.matches) {
      clearTimeout(timer);
      paint('happy', 0, 0, true);
      timer = setTimeout(idle, 1300);
      return;
    }
    play([[155, 'paw'], [195, 'happy', 0, -3, true], [120, 'stand'],
          [220, 'happy', 0, -2, true], [750, 'happy', 0, 0, true]], idle);
  });
  motion?.addEventListener?.('change', idle);
  document.addEventListener('visibilitychange', idle);
  paint('sit');
  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver(entries => {
      onScreen = entries[0].isIntersecting;
      idle();
    });
    observer.observe(canvas);
  } else {
    idle();
  }
})();

