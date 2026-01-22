import { Card, CardBody } from "@heroui/react";


export default function SectionLayout(
  {children, isReverse}: {children: React.ReactNode, isReverse?: boolean}){
  return (
    <Card isBlurred isPressable className="flex min-w-80 max-w-7xl min-h-50 max-h-lg light text-foreground bg-background z-10 rounded-lg">
      <CardBody className={"text-start " + (isReverse ? "flex-row-reverse" : "flex-row")}>
        {children}
      </CardBody>
    </Card>
  )
}