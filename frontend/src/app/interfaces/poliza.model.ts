export interface Poliza {
    id: number;
    numeroDocumento: string;
    cuota: string;
    empresa: string;
    numeroOperacion: string | null;
    fecha: string;
    importe: number;
    tipoCambio: number;
    equivalenteSoles: number;

    banco: {
        id: number;
        nombre: string;
    };

    moneda: {
        id: number;
        nombre: string;
    };

    medioPago: {
        id: number;
        nombre: string;
    };
}