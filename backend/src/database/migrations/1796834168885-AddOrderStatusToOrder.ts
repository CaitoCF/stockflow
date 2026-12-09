import { MigrationInterface, QueryRunner } from "typeorm";

export class AddOrderStatusToOrder1796834168885 implements MigrationInterface {
    name = 'AddOrderStatusToOrder1796834168885'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "order" ADD "status" character varying(30) NOT NULL DEFAULT 'pending'`);
        await queryRunner.query(`ALTER TABLE "order" ALTER COLUMN "totalPrice" SET DEFAULT '0'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "order" ALTER COLUMN "totalPrice" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "order" DROP COLUMN "status"`);
    }

}
