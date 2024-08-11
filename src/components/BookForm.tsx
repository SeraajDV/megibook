import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { DrawerClose } from "./ui/drawer"

const formSchema = z.object({
  title: z.string().min(1, {
    message: "Book title must be at least 1 character.",
  }),
  totalPages: z.number().min(1, { message: "Total pages must be at least 1." }),
  pagesRead: z.number()
})

export function BookForm() {
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      totalPages: 0,
      pagesRead: 0,
    },
  })
 

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
  }

  return (
    <div>
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="wow that's wild" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="totalPages"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Total number of pages</FormLabel>
              <FormControl>
                <Input placeholder="690" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="totalPages"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pages read</FormLabel>
              <FormControl>
                <Input placeholder="Go read" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <DrawerClose className="w-full max-w-sm">
          <Button type="submit" className="w-11/12">Submit</Button>
        </DrawerClose>
      </form>
    </Form>
    </div>
  )
}
