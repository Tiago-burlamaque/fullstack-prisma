import type { Request, Response } from "express";
import { prisma } from "../../lib/prisma.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

interface DadosRegister {
    nome: string;
    email: string;
    senha: string;
}

interface DadosLogin {
    email: string,
    senha: string | Buffer<ArrayBufferLike>
}

export const createUser = async (
    req: Request<{}, {}, DadosRegister>,
    res: Response
) => {
    try {
        const { nome, email, senha } = req.body;

        const usuarioExistente = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if (usuarioExistente) {
            return res.status(409).json({
                message: "E-mail já cadastrado"
            });
        }

        const hash = await bcrypt.hash(senha, 10);

        const usuario = await prisma.user.create({
            data: {
                nome,
                email,
                senha: hash
            }
        });

        return res.status(201).json(usuario);
    } catch (error) {
        return res.status(500).json({
            message: "Erro ao criar usuário",
            error,
        });
    }
};

export const loginUser = async (
    req: Request<{}, {}, DadosLogin>,
    res: Response
) => {
    try {
        const { email, senha } = req.body;

        const usuario = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if (!usuario) {
            return res.status(401).json({
                message: "E-mail ou senha inválidos"
            });
        }

        const senhaValida = await bcrypt.compare(
            senha,
            usuario.senha
        );

        if (!senhaValida) {
            return res.status(401).json({
                message: "E-mail ou senha inválidos"
            });
        }

        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error("JWT_SECRET não configurado");
        }

        const token = jwt.sign({
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email,
        }, secret, {
            expiresIn: "1h"
        })

        return res.status(200).json({
            message: "Login realizado com sucesso",
            token,
        });

    } catch (error) {
        return res.status(500).json({
            message: "Erro interno do servidor"
        });
    }
};