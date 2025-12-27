import { CreateUserDTO } from '@modules/user/services/dto/CreateUserDTO';
import { UpdateUserDTO } from '@modules/user/services/dto/UpdateUserDTO';
import { CreateUserDatabaseDTO } from '@modules/user/infra/database/dto/CreateUserDatabaseDTO';
import { UpdateUserDatabaseDTO } from '@modules/user/infra/database/dto/UpdateUserDatabaseDTO';

export class UserFactory {
  static toCreateDatabaseDTO(serviceDTO: CreateUserDTO): CreateUserDatabaseDTO {
    return {
      name: serviceDTO.name,
      surname: serviceDTO.surname,
      email: serviceDTO.email,
      password: serviceDTO.password,
    };
  }

  static toUpdateDatabaseDTO(serviceDTO: UpdateUserDTO): UpdateUserDatabaseDTO {
    const databaseDTO: UpdateUserDatabaseDTO = {};

    if (serviceDTO.name !== undefined) {
      databaseDTO.name = serviceDTO.name;
    }
    if (serviceDTO.surname !== undefined) {
      databaseDTO.surname = serviceDTO.surname;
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
