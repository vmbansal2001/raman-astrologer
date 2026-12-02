// Traditional 15 × 15 Ram Shalaka akshara chart. Source and mapping notes:
// docs/services-reference.md. The verse text and reflections are managed in Sanity.
export const RAM_GRID = [
  "सु प्र उ बि हो मु ग ब सु नु बि घ धि इ द",
  "र रु फ सि सि रहिं बस हि मं ल न ल य न अं",
  "सुज सो ग सु कु म स ग त न इ ल धा बे नो",
  "त्य र न कु जो म रि र र अ की हो सं रा य",
  "पु सु थ सी जे इ ग म सं क रे हो स स नि",
  "त र त र स हुँ ह ब ब प चि स हिं स तु",
  "म का ा र र म मि मी म्हा ा जा हू हीं ा ा",
  "ता रा रे री हृ का फ खा जू ई र रा पू द ल",
  "नि को जो गो न मु ज य ने मनि क ज प स ल",
  "हि रा मि स रि ग द न्मु ख म खि जि म त जं",
  "सिं ख नु न को मि निज र्क ग धु ध सु का स र",
  "गु ब म अ रि नि म ल ा न ढ़ ती न क भ",
  "ना पु व अ ा र ल ा ए तु र न नु वै थ",
  "सि हु सु म्हा रा र स स र त न ख ा ज ा",
  "र ा ा ला धी ा री ा हू हीं खा जू ई रा रे",
].map((row) => row.split(" "));

// Each ninth cell belongs to the same chaupai. Preserve the reference's
// original result identifiers, rather than introducing a random result.
const READING_ORDER = [1, 2, 3, 4, 0, 5, 6, 7, 8] as const;
export function ramReadingOrder(cell: number) {
  if (!Number.isInteger(cell) || cell < 0 || cell >= 225)
    throw new RangeError("Choose a cell in the 15 × 15 chart.");
  return READING_ORDER[cell % 9];
}

export function moveRamFocus(cell: number, key: string, wholeGrid = false) {
  const rowStart = Math.floor(cell / 15) * 15;
  switch (key) {
    case "ArrowRight":
      return Math.min(rowStart + 14, cell + 1);
    case "ArrowLeft":
      return Math.max(rowStart, cell - 1);
    case "ArrowDown":
      return cell >= 210 ? cell : cell + 15;
    case "ArrowUp":
      return cell < 15 ? cell : cell - 15;
    case "Home":
      return wholeGrid ? 0 : rowStart;
    case "End":
      return wholeGrid ? 224 : rowStart + 14;
    default:
      return cell;
  }
}
