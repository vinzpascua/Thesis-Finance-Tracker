const SHEET_ID = "1v6OKSgmex82M6TA1NwAASWMH9Ui597aiv8RJ1iM7HqM";

export const getSheetData = async (sheetName) => {
  const res = await fetch(
    `https://opensheet.elk.sh/${SHEET_ID}/${sheetName}`
  );
  return res.json();
};