import { hashPassword } from "better-auth/crypto";

async function main() {
    const hashed = await hashPassword("password123");
    console.log(hashed);
}

main();
