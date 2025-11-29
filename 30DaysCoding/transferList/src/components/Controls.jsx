import React from "react";

function Controls({
  transferToLeft,
  transferToRight,
  disableLeft,
  disableRight,
}) {
  return (
    <div>
      <button onClick={transferToLeft} disabled={disableRight}>
        Left
      </button>
      <button onClick={transferToRight} disabled={disableLeft}>
        Right
      </button>
    </div>
  );
}

export default Controls;
