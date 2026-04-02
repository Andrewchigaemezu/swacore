function P16({ children, classname }) {
  return (
    <p style={{ fontSize: "1.6rem" }} className={classname}>
      {children}
    </p>
  );
}

export function P16B({ children, classname }) {
  return (
    <p style={{ fontSize: "1.6rem", fontWeight: 900 }} className={classname}>
      {children}
    </p>
  );
}

export default P16;
