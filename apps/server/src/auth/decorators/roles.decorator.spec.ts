import { Reflector } from "@nestjs/core";
import { Roles, ROLES_KEY } from "./roles.decorator";

describe("Roles Decorator", () => {
	let reflector: Reflector;

	beforeEach(() => {
		reflector = new Reflector();
	});

	it("should set metadata with single role", () => {
		@Roles("ADMIN")
		class TestController {}

		const metadata = reflector.get(ROLES_KEY, TestController);
		expect(metadata).toEqual(["ADMIN"]);
	});

	it("should set metadata with multiple roles", () => {
		@Roles("ADMIN", "CLIENT", "PROFESSIONAL")
		class TestController {}

		const metadata = reflector.get(ROLES_KEY, TestController);
		expect(metadata).toEqual(["ADMIN", "CLIENT", "PROFESSIONAL"]);
	});

	it("should set metadata with no roles", () => {
		@Roles()
		class TestController {}

		const metadata = reflector.get(ROLES_KEY, TestController);
		expect(metadata).toEqual([]);
	});

	it("should work on methods", () => {
		class TestController {
			@Roles("ADMIN")
			testMethod() {}
		}

		const metadata = reflector.get(ROLES_KEY, TestController.prototype.testMethod);
		expect(metadata).toEqual(["ADMIN"]);
	});

	it("should work on methods with multiple roles", () => {
		class TestController {
			@Roles("ADMIN", "PROFESSIONAL")
			testMethod() {}
		}

		const metadata = reflector.get(ROLES_KEY, TestController.prototype.testMethod);
		expect(metadata).toEqual(["ADMIN", "PROFESSIONAL"]);
	});

	it("should allow method override of class metadata", () => {
		@Roles("PROFESSIONAL")
		class TestController {
			@Roles("ADMIN")
			adminMethod() {}

			normalMethod() {}
		}

		const classMetadata = reflector.get(ROLES_KEY, TestController);
		const adminMethodMetadata = reflector.get(ROLES_KEY, TestController.prototype.adminMethod);
		const normalMethodMetadata = reflector.get(ROLES_KEY, TestController.prototype.normalMethod);

		expect(classMetadata).toEqual(["PROFESSIONAL"]);
		expect(adminMethodMetadata).toEqual(["ADMIN"]);
		expect(normalMethodMetadata).toBeUndefined();
	});

	it("should use correct ROLES_KEY constant", () => {
		expect(ROLES_KEY).toBe("roles");
	});

	it("should handle duplicate roles", () => {
		const duplicateRoles = ["ADMIN", "ADMIN", "PROFESSIONAL"];

		class TestController {}

		Reflect.defineMetadata(ROLES_KEY, duplicateRoles, TestController);

		const metadata = reflector.get(ROLES_KEY, TestController);
		expect(metadata).toEqual(["ADMIN", "ADMIN", "PROFESSIONAL"]);
	});

	it("should maintain role order", () => {
		@Roles("PROFESSIONAL", "ADMIN")
		class TestController {}

		const metadata = reflector.get(ROLES_KEY, TestController);
		expect(metadata).toEqual(["PROFESSIONAL", "ADMIN"]);
		expect(metadata[0]).toBe("PROFESSIONAL");
		expect(metadata[1]).toBe("ADMIN");
	});

	it("should work with inheritance", () => {
		@Roles("ADMIN")
		class BaseController {}

		@Roles("PROFESSIONAL")
		class ChildController extends BaseController {}

		const baseMetadata = reflector.get(ROLES_KEY, BaseController);
		const childMetadata = reflector.get(ROLES_KEY, ChildController);

		expect(baseMetadata).toEqual(["ADMIN"]);
		expect(childMetadata).toEqual(["PROFESSIONAL"]);
	});
});
