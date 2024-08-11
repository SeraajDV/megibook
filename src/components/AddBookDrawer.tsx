import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { BookForm } from "./BookForm"

export function AddBookDrawer() {
  

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline" className="bg-purple-600 border-none hover:bg-purple-500">Add book</Button>
      </DrawerTrigger>
      <DrawerContent className="bg-purple-300">
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Please add a new book</DrawerTitle>
            <DrawerDescription>Make sure to add all of the details</DrawerDescription>
          </DrawerHeader>
          <div className="">
           <BookForm />
          </div>
          <DrawerFooter>
            {/* <Button>Submit</Button> */}
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
