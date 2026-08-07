import dayjs from "dayjs";

export function cleanBoardData(data: any) {
  if (!data?.boards?.length) return [];

  const items = data.boards[0].items_page.items;

  return items.map((item: any) => {
    const cleaned: Record<string, any> = {
      id: item.id,
      name: item.name,
    };

    item.column_values.forEach((column: any) => {
      let value = column.text ?? "";

      if (value === "" || value === null || value === undefined) {
        value = null;
      }

      if (
        typeof value === "string" &&
        value.includes("$")
      ) {
        value = Number(value.replace(/[$,]/g, ""));
      }

      if (
        typeof value === "string" &&
        dayjs(value).isValid()
      ) {
        value = dayjs(value).format("YYYY-MM-DD");
      }

      cleaned[column.id] = value;
    });

    return cleaned;
  });
}
