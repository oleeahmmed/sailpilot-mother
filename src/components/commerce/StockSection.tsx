import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { StockBoard } from "./StockBoard";

export function StockSection() {
  return (
    <section className="section stock" id="stock" aria-labelledby="stockTitle">
      <div className="wrap">
        <SectionHead way="Back of the shop" id="stockTitle" title="Know what you have and where it sits" />
        <StockBoard />
        <Reveal as="ul" className="strip">
          <li><b>Warehouses and branches</b><span>Stock levels, value and low-stock items per location</span></li>
          <li><b>Vendors</b><span>What you hold from each supplier, their sales and gross profit</span></li>
          <li><b>Categories and attributes</b><span>Nested categories, sizes, colours and other variants</span></li>
          <li><b>Recycle bin</b><span>Bring back a product you removed by mistake</span></li>
        </Reveal>
      </div>
    </section>
  );
}
