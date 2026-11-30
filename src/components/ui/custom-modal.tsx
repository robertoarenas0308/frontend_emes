"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { ReactNode } from "react";

type CustomModalProps = {
    isOpen: boolean;
    closeModal: () => void;
    title: string;
    description?: string;
    classW?:string;
    children: ReactNode;
}
export default function CustomModal({isOpen,closeModal,title,classW,description,children}:CustomModalProps) {
  return (
    <>
    {/* min-w-[600px] */}
    <Dialog open={isOpen} onOpenChange={() => closeModal()}>
        <DialogContent className={`w-[95vw] sm:w-full max-h-[90vh] overflow-y-auto ${classW ? classW : 'max-w-xl'} border-border bg-card text-foreground p-4 sm:p-6`}>
            <DialogHeader>
              <DialogTitle className="text-base sm:text-lg text-foreground">{title}</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                {description}
              </DialogDescription>
            </DialogHeader>
           {children}
        </DialogContent>
      </Dialog>
    </>
  )
}
