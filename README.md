# Sistema de Microservicios Hospitalario

Sistema de gestión hospitalaria basado en arquitectura de microservicios, utilizando NestJS, NATS, Prisma y MongoDB.

## Descripción del Sistema

Este sistema está compuesto por cuatro microservicios independientes que gestionan diferentes aspectos de un hospital:

1. **Patients-MS**: Gestiona la información básica de los pacientes
2. **Doctors-MS**: Gestiona la información de los doctores del hospital
3. **Appointments-MS**: Gestiona la programación de citas médicas
4. **MedicalRecords-MS**: Gestiona el historial médico de los pacientes

Todos los microservicios se comunican a través de NATS usando el patrón Request/Reply, y el sistema expone una API REST única a través de un API Gateway.

## Arquitectura

- **API Gateway**: Punto único de entrada HTTP (puerto 3000)
- **NATS**: Broker de mensajería para comunicación entre servicios (puerto 4222)
- **Bases de datos**:
  - Patients-MS: SQLite (`patients_db.db`)
  - Doctors-MS: SQLite (`doctors_db.db`)
  - Appointments-MS: MongoDB (`appointments_db`)
  - MedicalRecords-MS: SQLite (`medicalRecords_db.db`)

## Requisitos Previos

- Node.js (v18 o superior)
- npm o yarn
- NATS Server
- MongoDB

## Instalación

1. Clonar el repositorio:
```bash
git clone <url-del-repositorio>
cd finalexam
```

2. Instalar dependencias:
```bash
npm install
```

3. Iniciar NATS Server:
```bash
# En Windows (usando Docker)
docker run -d -p 4222:4222 -p 8222:8222 nats:latest

# O descargar e instalar NATS desde https://nats.io/download/
```

4. Iniciar MongoDB:
```bash
# En Windows (usando Docker)
docker run -d -p 27017:27017 mongo:latest

# O instalar MongoDB localmente
```

5. Configurar las bases de datos:

**Opción A: Usar el script automatizado (recomendado)**
```powershell
.\setup-databases.ps1
```

**Opción B: Configurar manualmente**
Para cada microservicio con Prisma (patients-ms, doctors-ms, medical-records-ms):
```bash
cd apps/patients-ms
npx prisma generate
npx prisma db push

cd ../doctors-ms
npx prisma generate
npx prisma db push

cd ../medical-records-ms
npx prisma generate
npx prisma db push
```

**Nota:** Si encuentras errores de "database is locked", cierra cualquier proceso que esté usando la base de datos o reinicia tu terminal.

## Ejecución

### Opción 1: Ejecutar todos los servicios simultáneamente
```bash
npm run start:all
```

### Opción 2: Ejecutar cada servicio individualmente

En terminales separadas:

```bash
# Terminal 1 - Patients-MS
npm run start:patients

# Terminal 2 - Doctors-MS
npm run start:doctors

# Terminal 3 - Appointments-MS
npm run start:appointments

# Terminal 4 - MedicalRecords-MS
npm run start:medical-records

# Terminal 5 - API Gateway
npm run start:gateway
```

## Endpoints del API Gateway

### Patients

- `POST /patients` - Registrar un paciente
- `GET /patients` - Listar pacientes
- `GET /patients/:id` - Consultar paciente por ID
- `PUT /patients/:id` - Actualizar datos del paciente
- `DELETE /patients/:id` - Desactivar paciente

### Doctors

- `POST /doctors` - Registrar un doctor
- `GET /doctors` - Listar doctores (todos o por especialidad)
- `GET /doctors/:id` - Consultar doctor por ID
- `GET /doctors?specialty=Cardiología` - Listar doctores por especialidad
- `PUT /doctors/:id` - Actualizar información del doctor
- `DELETE /doctors/:id` - Desactivar doctor

### Appointments

- `POST /appointments` - Crear una cita médica
- `GET /appointments/patient/:patientId` - Consultar citas por paciente
- `GET /appointments/date?date=2026-08-05` - Consultar citas por fecha
- `PUT /appointments/:id/cancel` - Cancelar una cita
- `PUT /appointments/:id/reschedule` - Reprogramar una cita

### Medical Records

- `POST /medical-records` - Registrar un nuevo diagnóstico/tratamiento
- `GET /medical-records/patient/:patientId` - Consultar historial clínico completo de un paciente

## Subjects NATS Utilizados

### Patients-MS
- `patients.create` - Crear paciente
- `patients.findOne` - Buscar paciente por ID
- `patients.findAll` - Listar todos los pacientes
- `patients.update` - Actualizar paciente
- `patients.deactivate` - Desactivar paciente

### Doctors-MS
- `doctors.create` - Crear doctor
- `doctors.findOne` - Buscar doctor por ID
- `doctors.findAll` - Listar todos los doctores activos
- `doctors.findBySpecialty` - Listar doctores por especialidad
- `doctors.update` - Actualizar doctor
- `doctors.deactivate` - Desactivar doctor

### Appointments-MS
- `appointments.create` - Crear cita médica
- `appointments.findByPatient` - Buscar citas por paciente
- `appointments.findByDate` - Buscar citas por fecha
- `appointments.cancel` - Cancelar cita
- `appointments.reschedule` - Reprogramar cita

### MedicalRecords-MS
- `medical-records.create` - Crear registro médico
- `medical-records.findByPatient` - Buscar historial por paciente

## Pruebas

El archivo `apps/api-gateway/general.test.rest` contiene todas las solicitudes HTTP para probar las funcionalidades del sistema. Puedes usar la extensión REST Client de VS Code para ejecutar estas pruebas.

## Estructura del Proyecto

```
finalexam/
├── apps/
│   ├── api-gateway/          # API Gateway (HTTP REST)
│   ├── patients-ms/          # Microservicio de pacientes
│   ├── doctors-ms/           # Microservicio de doctores
│   ├── appointments-ms/      # Microservicio de citas
│   └── medical-records-ms/   # Microservicio de historiales
├── package.json
└── README.md
```

## Reglas de Negocio Implementadas

### Appointments-MS
- No se puede crear una cita para pacientes o doctores inexistentes
- No se puede crear una cita con un doctor inactivo
- El estado inicial de la cita debe ser "agendada"
- No se puede crear una cita con una fecha pasada
- No se pueden crear citas duplicadas

### MedicalRecords-MS
- No se puede registrar un historial médico para un paciente inexistente
- La fecha del historial no puede ser futura
- Una vez creado el historial no debe poder eliminarse, ni modificarse, solo consultarse

## Tecnologías Utilizadas

- **NestJS**: Framework para Node.js
- **NATS**: Sistema de mensajería
- **Prisma**: ORM para bases de datos SQL
- **MongoDB**: Base de datos NoSQL para citas
- **SQLite**: Base de datos SQL para pacientes, doctores e historiales
- **TypeScript**: Lenguaje de programación

## Autor

Sistema desarrollado para el examen final de arquitectura de microservicios.
