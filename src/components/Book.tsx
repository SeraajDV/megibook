import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress"

interface BookProps {
  title: string
  totalPages: number
  pagesRead: number
}

export default function Book({ title, totalPages, pagesRead }: BookProps) {
  const progress = (pagesRead / totalPages) * 100
  return (
    <Card className="w-[300px] bg-purple-400 border-none flex flex-col justify-between">
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Progress value={progress} />
        <p className="text-center">{`${pagesRead} pages read / ${totalPages} total pages`}</p>
      </CardContent>
    </Card>
  );
}
