import path from "node:path"
import fs from "node:fs/promises"
import { mapToDTO } from "../../funcionesMAP.js"
import { mapToReserva } from "../../funcionesMAP.js"
import { ReservaModel } from "../schemas/reservaSchema.js"

export class ReservasRepository {
    constructor() {
        this.model = ReservaModel; 
    }

    async findAll(parametrosCriterios) {
        const query = {};
        if (parametrosCriterios.cantLT) {
            query.cantHuespedes = { $lt: Number(parametrosCriterios.cantLT) };
        }
        else if(parametrosCriterios.huespedId) {
            query.huespedReservador = { $eq: parametrosCriterios.huespedId };
        }
        else if(parametrosCriterios.alojamientoId) {
            query.alojamientoId = { $eq: parametrosCriterios.alojamientoId };
        }
        return this.model.find(query).populate('huespedReservador').populate('alojamiento');
    }

    async countAll() {
        const reservas = await this.model.find();
        return reservas.length;
    }

    async findByPage(pageNum, limitNum, parametrosCriterios) {
        const reservas = await this.findAll(parametrosCriterios);
        
        const offset = (pageNum - 1) * limitNum
        
        return reservas.slice(offset, offset + limitNum)
    }

    async findById(id) {
        return this.model.findById(id)
            .populate('huespedReservador')
            .populate('alojamiento');
    }

    async save(reserva) {  // le llega la reserva ya parseada a la clase reserva
        if(reserva.id) {
            // PUT
            return this.model.findByIdAndUpdate(reserva.id, reserva, { new: true, runValidators: true })
                .populate('huespedReservador')
                .populate('alojamiento');
        }
        else {
            // POST
            //reserva.huespedReservador = reserva.huespedReservador._id;
            const nuevaReserva = new this.model(reserva);
            const reservaGuardada = await nuevaReserva.save();
            return this.model.findById(reservaGuardada._id)
                .populate('huespedReservador')
                .populate('alojamiento');
        }
    }

    async deleteById(id) {
        const resultado = await this.model.findByIdAndDelete(id);
        return resultado !== null;
    }
}