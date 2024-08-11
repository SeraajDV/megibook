import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface BookProps {
  title: string;
  totalPages: number;
  pagesRead: number;
}

export default function Book({ title, totalPages, pagesRead }: BookProps) {
  const progress = (pagesRead / totalPages) * 100;
  function truncatedTitle() {
    return title.length > 50 ? title.slice(0, 50 - 1) + "…" : title;
  }
  return (
    <Card className="w-[300px] max-h-[150px] bg-purple-400 border-none flex flex-col">
      <CardHeader>
        <CardTitle className="text-base">{truncatedTitle()}</CardTitle>
      </CardHeader>
      <CardContent>
        {totalPages == pagesRead ? (
          <>
            <Progress value={progress} />
            <p className="text-center">{`${pagesRead} pages read / ${totalPages} total pages`}</p>
            <p className="text-center font-bold">Completed</p>
          </>
        ) : pagesRead == 0 ? (
          <>
            <Progress value={progress} />
            <p className="text-center">{`${pagesRead} pages read / ${totalPages} total pages`}</p>
            <p className="text-center font-bold">Not started</p>
          </>
        ) : (
          <>
            <Progress value={progress} />
            <p className="text-center">{`${pagesRead} pages read / ${totalPages} total pages`}</p>
          </>
        )}
      </CardContent>
    </Card>
  );
}
