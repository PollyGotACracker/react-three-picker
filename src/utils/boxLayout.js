const COLUMN_GAP = 2;
const ROW_GAP = 8;
const FLOOR_PADDING = 2;

export function getBoxLayout({ boxCount, rowCount, boxSize }) {
  const columnCount = Math.ceil(boxCount / rowCount);
  const filledRowCount = Math.ceil(boxCount / columnCount);
  const columnStep = boxSize + COLUMN_GAP;
  const rowStep = boxSize + ROW_GAP;

  const positions = Array.from({ length: boxCount }, (_, index) => {
    const column = index % columnCount;
    const row = Math.floor(index / columnCount);
    return [
      (column - (columnCount - 1) / 2) * columnStep,
      ((filledRowCount - 1) / 2 - row) * rowStep,
    ];
  });

  return {
    positions,
    floorWidth: columnStep * columnCount - COLUMN_GAP + FLOOR_PADDING * 2,
    floorLength: rowStep * filledRowCount - ROW_GAP + FLOOR_PADDING * 2,
  };
}
