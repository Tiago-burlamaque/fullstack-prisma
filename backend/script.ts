import { prisma } from './lib/prisma.js';

const main = async () => {
    try {
        const user = await prisma.user.create({
            data: {
                nome: "Tiago",
                email: "tiago@gmail.com",
                senha: "tiago123"
            }
        })

        console.log(`Usuário criado com sucesso. ${user}`)
    } catch (error) {
        console.log(`Erro ao criar usuário. ${error}`)
    }
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.log(e);
        await prisma.$disconnect();
        process.exit(1);
    })