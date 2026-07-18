using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace RegionServicesapi.Migrations
{
    /// <inheritdoc />
    public partial class Testing : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "5750130e-8c3e-442e-9007-bf2bc625dc0e");

            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "c0656386-3b97-4b23-b7e4-e84e24966227");

            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "d6fb5ce8-a6cc-4d88-9142-0b29a3fa3d6e");

            migrationBuilder.InsertData(
                table: "AspNetRoles",
                columns: new[] { "Id", "ConcurrencyStamp", "Name", "NormalizedName" },
                values: new object[,]
                {
                    { "4dfc3754-4aca-475a-82b5-9189b3a447a3", null, "User", "USER" },
                    { "e0162aa4-b08e-48de-94ad-08892f660e7f", null, "Company", "COMPANY" },
                    { "e8e8e78e-da5b-4819-a6d5-3a1b6ffcb0c2", null, "Admin", "ADMIN" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "4dfc3754-4aca-475a-82b5-9189b3a447a3");

            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "e0162aa4-b08e-48de-94ad-08892f660e7f");

            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "e8e8e78e-da5b-4819-a6d5-3a1b6ffcb0c2");

            migrationBuilder.InsertData(
                table: "AspNetRoles",
                columns: new[] { "Id", "ConcurrencyStamp", "Name", "NormalizedName" },
                values: new object[,]
                {
                    { "5750130e-8c3e-442e-9007-bf2bc625dc0e", null, "Company", "COMPANY" },
                    { "c0656386-3b97-4b23-b7e4-e84e24966227", null, "User", "USER" },
                    { "d6fb5ce8-a6cc-4d88-9142-0b29a3fa3d6e", null, "Admin", "ADMIN" }
                });
        }
    }
}
