import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

process.env.NEXT_PUBLIC_DEMO_ORIGIN = "https://justcodebase.netlify.app";
const { MdIframe } = await import("../src/components/blogs/ui/md-iframe.tsx");

function render(src) {
  return renderToStaticMarkup(
    createElement(MdIframe, {
      src,
      title: "Ease out",
      width: "85",
      height: "380",
    }),
  );
}

test("the exported page reserves the editor dimensions without loading the demo", () => {
  const html = render(
    "https://justcodebase.netlify.app/demos/easing?a=1&b=2#start",
  );
  assert.match(html, /width:85%/);
  assert.match(html, /height:380px/);
  assert.ok(
    html.includes(
      'href="https://github.com/Masculinn/justcodesessions/tree/main/src/app/demos/easing/page.tsx"',
    ),
  );
  assert.match(html, /aria-busy="false"/);
  assert.match(html, /Ease out/);
  assert.doesNotMatch(html, /<iframe|<link/);
});

test("other origins get a link only and unsafe URLs are discarded", () => {
  for (const src of [
    "https://another.netlify.app/",
    "https://justcodebase.netlify.app.example.org/",
    "https://justcodebase.netlify.app:8443/",
    "http://justcodebase.netlify.app/",
  ]) {
    const html = render(src);
    assert.match(html, /<a [^>]*href=/);
    assert.doesNotMatch(html, /<iframe|height:380px/);
  }
  assert.equal(render("javascript:alert(1)"), "");
  assert.equal(render("https://user@justcodebase.netlify.app/"), "");
});
