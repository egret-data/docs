import React, {type ComponentProps} from 'react';
import MDXComponents from '@theme-original/MDXComponents';

// Wrap every Markdown table in its own horizontal scroll box, so a wide table
// scrolls inside the content column instead of squeezing cells or running
// under the right-hand table of contents.
function Table(props: ComponentProps<'table'>) {
  return (
    <div className="egret-table-scroll">
      <table {...props} />
    </div>
  );
}

// A cell holding one short token (an id like KI-015, a number, true/false) is
// never split at a hyphen or inside the word.
function Td({children, className, ...rest}: ComponentProps<'td'>) {
  const short = typeof children === 'string' && children.length <= 24 && !/\s/.test(children);
  return (
    <td className={short ? `egret-nowrap ${className ?? ''}`.trim() : className} {...rest}>
      {children}
    </td>
  );
}

// Rendered as a plain <code>: Docusaurus' own Code treats non-string children as a block.
// A long inline-code name may wrap, but only after "." or "_" (never mid-word).
// The break point is a zero-width space added in CSS (.egret-brk), because Chrome breaks at
// <wbr> even under white-space: nowrap, which the key column of a table relies on.
function Code({children, ...rest}: ComponentProps<'code'>) {
  if (typeof children === 'string' && !children.includes('\n') && children.length > 14) {
    // Strong break points: after "." and "__" (always). Weak: after a single "_" (narrow screens only).
    const nodes: React.ReactNode[] = [];
    children.split(/(?<=__|\.)/).forEach((strong, i) => {
      strong.split(/(?<=_)/).forEach((weak, j) => {
        if (i > 0 && j === 0) nodes.push(<span key={`${i}.${j}`} className="egret-brk" />);
        if (j > 0) nodes.push(<span key={`${i}.${j}`} className="egret-brk-weak" />);
        nodes.push(weak);
      });
    });
    return <code {...rest}>{nodes}</code>;
  }
  return <MDXComponents.code {...rest}>{children}</MDXComponents.code>;
}

export default {...MDXComponents, table: Table, td: Td, code: Code};
