import Button from "@/components/Button";
import Card from "@/components/Card";
import InputText from "@/components/InputText";
import TextSm from "@/components/Typography/TextSm";
import cn from "@/utils/cn";
import Image from "next/image";
import BGImage from "public/order-summary-bg.png";

const OrderSummary = ({ className }: { className?: string }) => {
  return (
    <Card
      className={cn(
        "border border-borderGrey shadow-card-shadow bg-white",
        "rounded-10 pt-4 pb-7",
        className
      )}
    >
      <h4 className="text-lg leading-5 font-medium">Order Summary</h4>
      <div className="mt-5 flex gap-3 items-center">
        <InputText placeholder="Discount code" />
        <Button variant="secondary">Apply Code</Button>
      </div>
      <div className="mt-5 relative z-0">
        <Image src={BGImage} alt="" className="absolute -z-10 top-0 left-0" />
        <div className="z-20 px-6 py-4">
          <div className="flex justify-between items-center">
            <TextSm className="font-medium text-grey3">Price</TextSm>
            <TextSm className="font-medium">$3,000</TextSm>
          </div>

          <div className="flex justify-between items-center mt-2.5">
            <TextSm className="font-medium text-grey3">Traffic</TextSm>
            <TextSm className="font-medium">1000 GB</TextSm>
          </div>

          <div className="flex justify-between items-center mt-2.5">
            <TextSm className="font-medium text-grey3">Price Per GB</TextSm>
            <TextSm className="font-medium">$2.50</TextSm>
          </div>

          <div className="flex justify-between items-center mt-2.5 pb-7 mb-6 border-b-2 border-grey7 border-dashed">
            <TextSm className="font-medium text-lightBlue">Discount</TextSm>
            <TextSm className="font-medium text-lightBlue">50%</TextSm>
          </div>

          <div className="flex justify-between items-center">
            <TextSm className="font-medium">Total</TextSm>
            <div>
              <p className="text-[10px] leading-3 font-medium text-grey3 text-right">
                $3,000
              </p>
              <TextSm className="font-medium text-lightBlue mt-1">
                $1,500
              </TextSm>
            </div>
          </div>

          <Button className="mt-3 w-full" variant="primaryBig">
            Complete Order
          </Button>
        </div>
      </div>
    </Card>
  );
};
export default OrderSummary;
