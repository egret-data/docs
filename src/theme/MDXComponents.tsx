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

// A long inline-code name may wrap, but only after "." or "_" (never mid-word).
function Code({children, ...rest}: ComponentProps<'code'>) {
  if (typeof children === 'string' && !children.includes('\n') && children.length > 14) {
    const parts = children.split(/(?<=[._])/);
    return (
      <MDXComponents.code {...rest}>
        {parts.map((part, i) => (
          <React.Fragment key={i}>
            {i > 0 && <wbr />}
            {part}
          </React.Fragment>
        ))}
      </MDXComponents.code>
    );
  }
  return <MDXComponents.code {...rest}>{children}</MDXComponents.code>;
}

export default {...MDXComponents, table: Table, td: Td, code: Code};
