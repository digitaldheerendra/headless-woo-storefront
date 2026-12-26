"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { addItem, removeItem } from "@/lib/cart";

export async function addToCart(form: FormData) {
  let failed = false;
  try {
    await addItem(Number(form.get("id")));
  } catch (error) {
    console.error(error);
    failed = true;
  }
  revalidatePath("/", "layout");
  redirect(failed ? "/cart?error=1" : "/cart");
}

export async function removeFromCart(form: FormData) {
  let failed = false;
  try {
    await removeItem(String(form.get("key")));
  } catch (error) {
    console.error(error);
    failed = true;
  }
  revalidatePath("/", "layout");
  redirect(failed ? "/cart?error=1" : "/cart");
}
