import { GraphQLClient, gql } from "graphql-request";

const client = new GraphQLClient("https://api.monday.com/v2", {
  headers: {
    Authorization: process.env.MONDAY_API_KEY!,
  },
});

export async function fetchBoardItems(boardId: string) {
  const query = gql`
    query ($boardId: ID!) {
      boards(ids: [$boardId]) {
        id
        name

        items_page(limit: 50) {
          items {
            id
            name

            column_values {
              id
              text
            }
          }
        }
      }
    }
  `;

  const data: any = await client.request(query, {
    boardId,
  });

  if (
    !data?.boards ||
    data.boards.length === 0
  ) {
    return [];
  }

  return data.boards[0].items_page.items.map((item: any) => {
    const row: any = {
      id: item.id,
      name: item.name,
    };

    item.column_values.forEach((col: any) => {
      row[col.id] = col.text;
    });

    return row;
  });
}

export async function fetchDeals() {
  return await fetchBoardItems(
    process.env.DEALS_BOARD_ID!
  );
}

export async function fetchWorkOrders() {
  return await fetchBoardItems(
    process.env.WORKORDERS_BOARD_ID!
  );
}