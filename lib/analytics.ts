export function buildBusinessSummary(
  deals: any[],
  workOrders: any[]
) {
  const totalDeals = deals.length;
  const totalWorkOrders = workOrders.length;

  let openDeals = 0;
  let closedDeals = 0;
  let wonDeals = 0;
  let delayedWorkOrders = 0;
  let completedWorkOrders = 0;

  let totalRevenue = 0;

  deals.forEach((deal) => {
    const text = JSON.stringify(deal).toLowerCase();

    if (text.includes("open")) openDeals++;

    if (text.includes("closed")) closedDeals++;

    if (text.includes("won")) wonDeals++;

    Object.values(deal).forEach((value: any) => {
      const num = Number(
        String(value).replace(/[^0-9.-]/g, "")
      );

      if (!isNaN(num) && num > 1000) {
        totalRevenue += num;
      }
    });
  });

  workOrders.forEach((wo) => {
    const text = JSON.stringify(wo).toLowerCase();

    if (text.includes("delay")) delayedWorkOrders++;

    if (
      text.includes("completed") ||
      text.includes("complete")
    ) {
      completedWorkOrders++;
    }
  });

  return {
    totalDeals,
    totalWorkOrders,
    openDeals,
    closedDeals,
    wonDeals,
    delayedWorkOrders,
    completedWorkOrders,
    totalRevenue,
  };
}