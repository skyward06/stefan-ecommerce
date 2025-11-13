import { createSlug } from "lib/helpers";
import { hashPassword } from "lib/password";
import { APIError, handleAPIError } from "lib/errors";
import {
  createShop,
  createUser,
  findShopBySlug,
  findUserByEmail,
  getAllShops
} from "./services";
import { checkIsAdmin } from "../check-user-role";
import { registerShopSchema } from "./schema";
import { RegisterShopBody } from "./types";

export async function POST(req: Request) {
  try {
    const body: RegisterShopBody = await req.json();
    const validation = registerShopSchema.safeParse(body);
    if (!validation.success) {
      throw new APIError(validation.error.issues[0].message);
    }

    const {
      email,
      password,
      lastName,
      firstName,
      logo,
      phone,
      status,
      coverImage,
      shopName,
      shopAddress
    } = validation.data;

    const slug = createSlug(shopName);

    const [shopExist, sellerExist] = await Promise.all([
      findShopBySlug(slug, { id: true }),
      findUserByEmail(email)
    ]);

    if (shopExist) {
      throw new APIError("Shop already exist with given name", 400);
    }

    if (sellerExist) {
      throw new APIError("Seller already registered with given email", 400);
    }

    const hashedPassword = await hashPassword(password);

    const seller = await createUser({
      email,
      lastName,
      firstName,
      role: "SELLER",
      password: hashedPassword
    });

    await createShop({
      slug,
      logo,
      phone,
      status,
      coverImage,
      name: shopName,
      address: shopAddress,
      user: {
        connect: {
          id: seller.id
        }
      },
      sellerBalance: {
        create: {}
      }
    });

    return Response.json({ message: "Shop created successfully" }, { status: 201 });
  } catch (error) {
    return handleAPIError(error);
  }
}

export async function GET() {
  try {
    const isAdmin = await checkIsAdmin();
    if (!isAdmin) {
      throw new APIError("Unauthorized Access!", 401);
    }

    const shops = await getAllShops();
    return Response.json(shops);
  } catch (error) {
    return handleAPIError(error);
  }
}
