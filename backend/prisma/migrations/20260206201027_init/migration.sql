-- CreateTable
CREATE TABLE `Poliza` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `numeroDocumento` VARCHAR(191) NOT NULL,
    `cuota` VARCHAR(191) NOT NULL,
    `empresa` VARCHAR(191) NOT NULL,
    `numeroOperacion` VARCHAR(191) NULL,
    `fecha` DATE NOT NULL,
    `importe` DECIMAL(12, 2) NOT NULL,
    `tipoCambio` DECIMAL(12, 2) NOT NULL,
    `equivalenteSoles` DECIMAL(12, 2) NOT NULL,
    `bancoId` INTEGER NOT NULL,
    `monedaId` INTEGER NOT NULL,
    `medioPagoId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `Poliza_bancoId_idx`(`bancoId`),
    INDEX `Poliza_monedaId_idx`(`monedaId`),
    INDEX `Poliza_fecha_idx`(`fecha`),
    INDEX `Poliza_bancoId_monedaId_fecha_idx`(`bancoId`, `monedaId`, `fecha`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Banco` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Banco_nombre_key`(`nombre`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Moneda` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Moneda_nombre_key`(`nombre`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `MedioPago` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `MedioPago_nombre_key`(`nombre`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Poliza` ADD CONSTRAINT `Poliza_bancoId_fkey` FOREIGN KEY (`bancoId`) REFERENCES `Banco`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Poliza` ADD CONSTRAINT `Poliza_monedaId_fkey` FOREIGN KEY (`monedaId`) REFERENCES `Moneda`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Poliza` ADD CONSTRAINT `Poliza_medioPagoId_fkey` FOREIGN KEY (`medioPagoId`) REFERENCES `MedioPago`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
