import { CreateUserDTO } from '@modules/user/services/dto/CreateUserDTO';
import { UpdateUserDTO } from '@modules/user/services/dto/UpdateUserDTO';
import { CreateUserDatabaseDTO } from '@modules/user/infra/database/dto/CreateUserDatabaseDTO';
import { UpdateUserDatabaseDTO } from '@modules/user/infra/database/dto/UpdateUserDatabaseDTO';

export class UserFactory {
  static toCreateDatabaseDTO(serviceDTO: CreateUserDTO): CreateUserDatabaseDTO {
    return {
      firstName: serviceDTO.firstName,
      lastName: serviceDTO.lastName,
      email: serviceDTO.email,
      password: serviceDTO.password,
    };
  }

  static toUpdateDatabaseDTO(serviceDTO: UpdateUserDTO): UpdateUserDatabaseDTO {
    const databaseDTO: UpdateUserDatabaseDTO = {};

    if (serviceDTO.firstName !== undefined) {
      databaseDTO.firstName = serviceDTO.firstName;
    }
    if (serviceDTO.lastName !== undefined) {
      databaseDTO.lastName = serviceDTO.lastName;
    }
    if (serviceDTO.email !== undefined) {
      databaseDTO.email = serviceDTO.email;
    }
    if (serviceDTO.password !== undefined) {
      databaseDTO.password = serviceDTO.password;
    }

    return databaseDTO;
  }
}
