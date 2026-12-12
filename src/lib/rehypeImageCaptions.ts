type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

const isElement = (node: HastNode, tag?: string): boolean =>
  node.type === "element" && (!tag || node.tagName === tag);

const isWhitespace = (node: HastNode): boolean =>
  node.type === "text" && (node.value ?? "").trim() === "";

const toFigure = (img: HastNode): HastNode => {
  const props = img.properties ?? {};
  const title = typeof props.title === "string" ? props.title.trim() : "";
  const alt = typeof props.alt === "string" ? props.alt.trim() : "";
  const caption = title || alt;

  if ("title" in props) delete props.title;

  const children: HastNode[] = [img];
  if (caption) {
    children.push({
      type: "element",
      tagName: "figcaption",
      properties: {},
      children: [{ type: "text", value: caption }],
    });
  }

  return { type: "element", tagName: "figure", properties: {}, children };
};

const transformNode = (node: HastNode) => {
  if (!node.children) return;

  node.children = node.children.map((child) => {
    if (isElement(child, "p") && child.children?.length) {
      const imgs = child.children.filter((c) => isElement(c, "img"));
      const onlyImgs =
        imgs.length > 0 &&
        child.children.every((c) => isElement(c, "img") || isWhitespace(c));

      if (onlyImgs) {
        if (imgs.length === 1) return toFigure(imgs[0]);
        return {
          type: "element",
          tagName: "div",
          properties: { className: ["image-group"] },
          children: imgs.map(toFigure),
        };
      }
    }

    transformNode(child);
    return child;
  });
};

export function rehypeImageCaptions() {
  return (tree: HastNode) => transformNode(tree);
}
