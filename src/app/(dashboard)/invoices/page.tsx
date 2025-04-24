import InvoicesFunctionalTable from "@/modules/Invoices/InvoicesFunctionalTable";

type SearchParams = { [key: string]: string | string[] | undefined };

const Invoices = async ({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) => {
  const { tab } = await searchParams;

  return (
    <>
      <InvoicesFunctionalTable tab={Array.isArray(tab) ? tab[0] : tab} />
    </>
  );
};
export default Invoices;
