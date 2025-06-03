import { NotificacionService } from "../../services/notificacionService.js"
import { describe, expect, jest, test} from "@jest/globals"
import { TipoDeUsuario } from "../../models/entities/enums/tipoDeUsuario.js"
describe("NotificacionService - findUnreadByUser", () => {
  test('Debe buscar todas las notificaciones sin leer de usuario 1, con page 1 y limit 2', async () => {
    // Arrange
    const notificacion1 = {
      _id: "6825f6eb82023a660f3c4dab",
      fechaAlta: new Date("2025-05-15T14:15:07.098Z"),
      mensaje: "FFFFFFFF",
      usuario: "664a1b2c3d4e5f6789011111",
      leida: false,
    }

    const notificacion2 = {
      _id: "68283da81eff336d9b092980",
      fechaAlta: new Date("2025-05-17T07:41:28.855Z"),
      mensaje: "Este es un nuevo mensaje de hoy",
      usuario: "664a1b2c3d4e5f6789011111",
      leida: false,
    }

    const respuestaEsperada = [
      {
        id: "6825f6eb82023a660f3c4dab",
        fecha: new Date("2025-05-15T14:15:07.098Z"),
        mensaje: "FFFFFFFF",
        usuario: "664a1b2c3d4e5f6789011111",
        leida: false
      },
      {
        id: "68283da81eff336d9b092980",
        fecha: new Date("2025-05-17T07:41:28.855Z"),
        mensaje: "Este es un nuevo mensaje de hoy",
        usuario: "664a1b2c3d4e5f6789011111",
        leida: false
      }
    ]

    const mockNotificacionRepository = {
      findUnreadByUser: jest.fn().mockResolvedValue([notificacion1, notificacion2]),
      countAll: jest.fn().mockResolvedValue(2)
    }

    const notificacionService = new NotificacionService(mockNotificacionRepository)
    // Act
    const result = await notificacionService.findUnreadByUser("664a1b2c3d4e5f6789011111", 1, 2)
    // Assert
    expect(result).toEqual(respuestaEsperada)
    })
    test("Debe lanzar un error si ocurre un problema en el repositorio", async () => {
      //Arrange
      const userId = "664a1b2c3d4e5f6789011111"
      const page = 1
      const limit = 10
      const mockRepository = {
        findUnreadByUser: jest.fn().mockRejectedValue(new Error("Fallo al obtener notificaciones no leidas"))
      }
      const service = new NotificacionService(mockRepository)

      //Act + Assert
      await expect(service.findUnreadByUser(userId,page,limit))
      .rejects
      .toThrow("Fallo al obtener notificaciones no leidas")

    })
})

describe("NotificacionService - findReadByUser", () => {
  test("Debe devolver notificaciones leídas del usuario", async () => {
    // Arrange
    const userId = "664a1b2c3d4e5f6789011111"
    const page = 1
    const limit = 2

    const mockNotificaciones = [
      {
        _id: "1",
        fechaAlta: new Date("2025-05-18T12:00:00.000Z"),
        mensaje: "Notificación leída 1",
        usuario: userId,
        leida: true
      },
      {
        _id: "2",
        fechaAlta: new Date("2025-05-18T13:00:00.000Z"),
        mensaje: "Notificación leída 2",
        usuario: userId,
        leida: true
      }
    ]

    const mockRepository = {
      findReadByUser: jest.fn().mockResolvedValue(mockNotificaciones)
    }

    const service = new NotificacionService(mockRepository)

    // Act
    const result = await service.findReadByUser(userId, page, limit)

    // Assert
    expect(mockRepository.findReadByUser).toHaveBeenCalledWith(userId, page, limit)
    expect(result).toEqual([
      {
        id: "1",
        fecha: new Date("2025-05-18T12:00:00.000Z"),
        mensaje: "Notificación leída 1",
        usuario: userId,
        leida: true
      },
      {
        id: "2",
        fecha: new Date("2025-05-18T13:00:00.000Z"),
        mensaje: "Notificación leída 2",
        usuario: userId,
        leida: true
      }
    ])
  })
  test("Debe lanzar un error si ocurre un problema en el repositorio", async () => {
    const userId = "664a1b2c3d4e5f6789011111"
    const page = 1
    const limit = 2

    const mockRepository = {
      findReadByUser: jest.fn().mockRejectedValue(new Error("Fallo en base de datos"))
    }

    const service = new NotificacionService(mockRepository)

    await expect(service.findReadByUser(userId, page, limit))
      .rejects
      .toThrow("Fallo en base de datos")
  })
})

describe("NotificacionService - markAsRead", () => {
  test("Debe marcar una notificación como leída", async () => {
    // Arrange
    const id = "6825f6eb82023a660f3c4dab"
    const usuarioId = "664a1b2c3d4e5f6789011111"

    const notificacionLeida = {
      _id: id,
      fechaAlta: new Date("2025-05-18T10:00:00.000Z"),
      mensaje: "Mensaje leído",
      usuario: usuarioId,
      leida: true
    }

    const mockRepository = {
      markAsRead: jest.fn().mockResolvedValue(notificacionLeida)
    }

    const service = new NotificacionService(mockRepository)

    // Act
    const result = await service.markAsRead(id)

    // Assert
    expect(mockRepository.markAsRead).toHaveBeenCalledWith(id)
    expect(result).toEqual({
      id,
      fecha: new Date("2025-05-18T10:00:00.000Z"),
      mensaje: "Mensaje leído",
      usuario: usuarioId,
      leida: true
    })
  })
  test("Debe lanzar un error si no se encuentra la notificacion", async() => {
    const mockRepository ={
      markAsRead: jest.fn().mockRejectedValue(new Error("documento no encntrado"))
    }

    const service = new NotificacionService(mockRepository)
    const notificacionId = "665fabcde123456789012345"

    await expect(service.markAsRead(notificacionId))
    .rejects
    .toThrow("documento no encntrado")

    expect(mockRepository.markAsRead).toHaveBeenCalledWith(notificacionId)
  })
})




