/*

// Jest unit tests for ReservaService.findAll
describe("ReservaService.findAll", () => {
  let reservasRepository, usuarioRepository, alojamientoRepository, cambioEstadoReservaRepository, alojamientoService, notificacionService;
  let reservaService;

  beforeEach(() => {
    reservasRepository = {
      findByPage: jest.fn(),
      countAll: jest.fn()
    };
    usuarioRepository = {};
    alojamientoRepository = {};
    cambioEstadoReservaRepository = {};
    alojamientoService = {};
    notificacionService = {};

    reservaService = new (require("../../services/reservasService.js").ReservaService)({
      reservasRepository,
      usuarioRepository,
      alojamientoRepository,
      cambioEstadoReservaRepository,
      alojamientoService,
      notificacionService
    });

    // Mock mapToDTO globally
    jest.spyOn(require("../../funcionesMAP.js"), "mapToDTO").mockImplementation((reservas) => reservas.map(r => ({ id: r.id })));
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("should return paginated reservas with default page and limit", async () => {
    const reservas = [{ id: 1 }, { id: 2 }];
    reservasRepository.findByPage.mockResolvedValue(reservas);
    reservasRepository.countAll.mockResolvedValue(20);

    const reqQuery = {};
    const result = await reservaService.findAll(reqQuery);

    expect(reservasRepository.findByPage).toHaveBeenCalledWith(1, 10, {});
    expect(reservasRepository.countAll).toHaveBeenCalled();
    expect(result).toEqual({
      page: 1,
      per_page: 10,
      total: 20,
      total_pages: 2,
      data: [{ id: 1 }, { id: 2 }]
    });
  });

  test("should use custom page and limit and pass extra filters", async () => {
    const reservas = [{ id: 3 }];
    reservasRepository.findByPage.mockResolvedValue(reservas);
    reservasRepository.countAll.mockResolvedValue(5);

    const reqQuery = { page: 2, limit: 1, estado: "PENDIENTE" };
    const result = await reservaService.findAll(reqQuery);

    expect(reservasRepository.findByPage).toHaveBeenCalledWith(2, 1, { estado: "PENDIENTE" });
    expect(reservasRepository.countAll).toHaveBeenCalled();
    expect(result.page).toBe(2);
    expect(result.per_page).toBe(1);
    expect(result.total).toBe(5);
    expect(result.total_pages).toBe(5);
    expect(result.data).toEqual([{ id: 3 }]);
  });

  test("should clamp limit to 100 max", async () => {
    reservasRepository.findByPage.mockResolvedValue([]);
    reservasRepository.countAll.mockResolvedValue(0);

    await reservaService.findAll({ limit: 200 });
    expect(reservasRepository.findByPage).toHaveBeenCalledWith(1, 100, {});
  });

  test("should set page to at least 1", async () => {
    reservasRepository.findByPage.mockResolvedValue([]);
    reservasRepository.countAll.mockResolvedValue(0);

    await reservaService.findAll({ page: -5 });
    expect(reservasRepository.findByPage).toHaveBeenCalledWith(1, 10, {});
  });

  test("should handle errors from repository", async () => {
    reservasRepository.findByPage.mockRejectedValue(new Error("DB error"));
    await expect(reservaService.findAll({})).rejects.toThrow("DB error");
  });
});
*/