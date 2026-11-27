export type SedeType =
  | 'Dirección General'
  | 'Regional'
  | 'Centro de Formación'
  | 'Subsede'
  | 'SPE'
  | 'Oficina de Negocios';

export interface SenaRegional {
  code: number;
  name: string;
  departmentLabel: string;
}

export interface SenaSedeRecord {
  id: string;
  regionalCode: number;
  centerCode: string;
  sedeType: SedeType;
  previousName: string;
  name: string;
  groupName: string;
  municipality: string;
  address: string;
  note?: string;
}

export const REGIONALES_SOURCE_DOC = {
  title: 'Tabla Nacional de Regionales y Centros de Formación SENA',
  pdfHref: '/assets/aistudio/846_2_regionales_y_centros_SENA_8e808e4d.pdf',
  observations: [
    'Estructura de 9 columnas: Regional, Código Regional, Código Centro de Formación, Tipo de Sede, Nombre Anterior, Nombre Nuevo, Nombre Agrupación, Municipio y Dirección Actual.',
    'Abarca 1 Dirección General (código 1) y 33 Regionales departamentales/distritales (códigos 5 al 99).',
    'Distingue 6 tipos de sede: Dirección General, Regional (Despacho código 1010), Centro de Formación, Subsede, SPE (Servicio Público de Empleo) y Oficina de Negocios.',
    'Normalización aplicada: se corrigieron caracteres rotos de codificación del PDF original, el error de transcripción en el código 9125 (Tuluá: Centro Latinoamericano de Especies Menores) y el bloque co-ubicado en Tecnoparque Central Soacha.'
  ]
};

export const SENA_REGIONALES: SenaRegional[] = [
  { code: 1, name: 'DIRECCIÓN GENERAL', departmentLabel: 'Nivel Nacional · Bogotá' },
  { code: 5, name: 'ANTIOQUIA', departmentLabel: 'Antioquia' },
  { code: 8, name: 'ATLÁNTICO', departmentLabel: 'Atlántico' },
  { code: 11, name: 'DISTRITO CAPITAL', departmentLabel: 'Bogotá D.C.' },
  { code: 13, name: 'BOLÍVAR', departmentLabel: 'Bolívar' },
  { code: 15, name: 'BOYACÁ', departmentLabel: 'Boyacá' },
  { code: 17, name: 'CALDAS', departmentLabel: 'Caldas' },
  { code: 18, name: 'CAQUETÁ', departmentLabel: 'Caquetá' },
  { code: 19, name: 'CAUCA', departmentLabel: 'Cauca' },
  { code: 20, name: 'CESAR', departmentLabel: 'Cesar' },
  { code: 23, name: 'CÓRDOBA', departmentLabel: 'Córdoba' },
  { code: 25, name: 'CUNDINAMARCA', departmentLabel: 'Cundinamarca' },
  { code: 27, name: 'CHOCÓ', departmentLabel: 'Chocó' },
  { code: 41, name: 'HUILA', departmentLabel: 'Huila' },
  { code: 44, name: 'GUAJIRA', departmentLabel: 'La Guajira' },
  { code: 47, name: 'MAGDALENA', departmentLabel: 'Magdalena' },
  { code: 50, name: 'META', departmentLabel: 'Meta' },
  { code: 52, name: 'NARIÑO', departmentLabel: 'Nariño' },
  { code: 54, name: 'NORTE DE SANTANDER', departmentLabel: 'Norte de Santander' },
  { code: 63, name: 'QUINDÍO', departmentLabel: 'Quindío' },
  { code: 66, name: 'RISARALDA', departmentLabel: 'Risaralda' },
  { code: 68, name: 'SANTANDER', departmentLabel: 'Santander' },
  { code: 70, name: 'SUCRE', departmentLabel: 'Sucre' },
  { code: 73, name: 'TOLIMA', departmentLabel: 'Tolima' },
  { code: 76, name: 'VALLE', departmentLabel: 'Valle del Cauca' },
  { code: 81, name: 'ARAUCA', departmentLabel: 'Arauca' },
  { code: 85, name: 'CASANARE', departmentLabel: 'Casanare' },
  { code: 86, name: 'PUTUMAYO', departmentLabel: 'Putumayo' },
  { code: 88, name: 'SAN ANDRÉS', departmentLabel: 'Archipiélago de San Andrés' },
  { code: 91, name: 'AMAZONAS', departmentLabel: 'Amazonas' },
  { code: 94, name: 'GUAINÍA', departmentLabel: 'Guainía' },
  { code: 95, name: 'GUAVIARE', departmentLabel: 'Guaviare' },
  { code: 97, name: 'VAUPÉS', departmentLabel: 'Vaupés' },
  { code: 99, name: 'VICHADA', departmentLabel: 'Vichada' }
];

export const SENA_SEDES: SenaSedeRecord[] = [
  // 1 - DIRECCION GENERAL
  {
    id: '1-1001-dg',
    regionalCode: 1,
    centerCode: '1001',
    sedeType: 'Dirección General',
    previousName: 'DIRECCIÓN GENERAL',
    name: 'DIRECCIÓN GENERAL',
    groupName: 'DIRECCIÓN GENERAL',
    municipality: 'BOGOTÁ',
    address: 'Calle 57 No 8 - 69'
  },
  {
    id: '1-1013-pub',
    regionalCode: 1,
    centerCode: '1013',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - GRUPO PUBLICACIONES',
    name: 'SUBSEDE - GRUPO PUBLICACIONES',
    groupName: 'DIRECCIÓN GENERAL',
    municipality: 'BOGOTÁ',
    address: 'Carrera 39 No. 9 - 22'
  },
  {
    id: '1-1001-tp-bog',
    regionalCode: 1,
    centerCode: '1001',
    sedeType: 'Dirección General',
    previousName: 'TECNOPARQUE CAZUCA',
    name: 'TECNOPARQUE COLOMBIA NODO BOGOTÁ CENTRAL',
    groupName: 'DIRECCIÓN GENERAL',
    municipality: 'BOGOTÁ',
    address: 'Calle 54 No 10-39'
  },
  {
    id: '1-1001-tp-soacha',
    regionalCode: 1,
    centerCode: '1001',
    sedeType: 'Dirección General',
    previousName: 'TECNOPARQUE COLOMBIA NODO BOGOTÁ',
    name: 'TECNOPARQUE COLOMBIA NODO BOGOTÁ (TECNOPARQUE CENTRAL SOACHA)',
    groupName: 'TECNOPARQUE CENTRAL SOACHA',
    municipality: 'SOACHA',
    address: 'Calle 8 No. 6-54 entrada 3 zona industrial Cazucá'
  },

  // 5 - ANTIOQUIA
  {
    id: '5-1010-reg',
    regionalCode: 5,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL ANTIOQUIA',
    name: 'DESPACHO REGIONAL ANTIOQUIA',
    groupName: 'REGIONAL ANTIOQUIA',
    municipality: 'MEDELLÍN',
    address: 'Calle 51 57-70'
  },
  {
    id: '5-9301-cf',
    regionalCode: 5,
    centerCode: '9301',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE COMERCIO',
    name: 'CENTRO DE COMERCIO',
    groupName: 'REGIONAL ANTIOQUIA',
    municipality: 'MEDELLÍN',
    address: 'Calle 51 No 57-70'
  },
  {
    id: '5-9401-cf',
    regionalCode: 5,
    centerCode: '9401',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE SERVICIOS DE SALUD',
    name: 'CENTRO DE SERVICIOS DE SALUD',
    groupName: 'REGIONAL ANTIOQUIA',
    municipality: 'MEDELLÍN',
    address: 'Calle 51 No 57-70 Piso 2'
  },
  {
    id: '5-9402-cf',
    regionalCode: 5,
    centerCode: '9402',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE SERVICIOS Y GESTIÓN EMPRESARIAL',
    name: 'CENTRO DE SERVICIOS Y GESTIÓN EMPRESARIAL',
    groupName: 'REGIONAL ANTIOQUIA',
    municipality: 'MEDELLÍN',
    address: 'Calle 57 No. 51-75'
  },
  {
    id: '5-9402-sub-gast',
    regionalCode: 5,
    centerCode: '9402',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE ESCUELA GASTRONÓMICA',
    name: 'SUBSEDE ESCUELA GASTRONÓMICA',
    groupName: 'SUBSEDE ESCUELA GASTRONÓMICA',
    municipality: 'MEDELLÍN',
    address: 'Calle 41 55-80 (Centro Internacional)'
  },
  {
    id: '5-9204-sub-argos',
    regionalCode: 5,
    centerCode: '9204',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE TECNOPARQUE TORRE ARGOS',
    name: 'SUBSEDE TECNOPARQUE TORRE ARGOS',
    groupName: 'SUBSEDE TECNOPARQUE TORRE ARGOS',
    municipality: 'MEDELLÍN',
    address: 'Carrera 46 56-11'
  },
  {
    id: '5-9101-cf',
    regionalCode: 5,
    centerCode: '9101',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO AGROPECUARIO LA SALADA',
    name: 'CENTRO DE LOS RECURSOS NATURALES RENOVABLES - LA SALADA',
    groupName: 'CENTRO DE LOS RECURSOS NATURALES RENOVABLES - LA SALADA',
    municipality: 'CALDAS - ANTIOQUIA',
    address: 'Km. 6 Vía Caldas La Pintada'
  },
  {
    id: '5-9101-sub-acuic',
    regionalCode: 5,
    centerCode: '9101',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE ACUÍCOLA',
    name: 'SUBSEDE ACUÍCOLA',
    groupName: 'SUBSEDE ACUÍCOLA',
    municipality: 'SAN JERÓNIMO',
    address: 'Vereda Loma Hermosa, kilómetro 1 vía nueva San Jerónimo-Santa Fe de Antioquia'
  },
  {
    id: '5-9101-sub-santafe',
    regionalCode: 5,
    centerCode: '9101',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE SANTA FE DE ANTIOQUIA',
    name: 'SUBSEDE SANTA FE DE ANTIOQUIA',
    groupName: 'SUBSEDE SANTA FE DE ANTIOQUIA',
    municipality: 'SANTA FE DE ANTIOQUIA',
    address: 'Calle 20 Nro. 8-30 Barrio Llano De Bolívar, sector Las Brisas'
  },
  {
    id: '5-9201-cf',
    regionalCode: 5,
    centerCode: '9201',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DEL CALZADO Y MANUFACTURA DE CUERO',
    name: 'CENTRO DEL DISEÑO Y MANUFACTURA DE CUERO',
    groupName: 'COMPLEJO SUR ITAGÜÍ',
    municipality: 'ITAGÜÍ',
    address: 'Calle 63 58B - 03'
  },
  {
    id: '5-9202-cf',
    regionalCode: 5,
    centerCode: '9202',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE CONFECCIONES',
    name: 'CENTRO DE FORMACIÓN EN DISEÑO, CONFECCIÓN Y MODA',
    groupName: 'COMPLEJO SUR ITAGÜÍ',
    municipality: 'ITAGÜÍ',
    address: 'Calle 63 58B - 03'
  },
  {
    id: '5-9205-cf',
    regionalCode: 5,
    centerCode: '9205',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO NACIONAL DE LA MADERA',
    name: 'CENTRO TECNOLÓGICO DEL MOBILIARIO',
    groupName: 'COMPLEJO SUR ITAGÜÍ',
    municipality: 'ITAGÜÍ',
    address: 'Calle 63 58B - 03'
  },
  {
    id: '5-9203-cf',
    regionalCode: 5,
    centerCode: '9203',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE LA CONSTRUCCIÓN',
    name: 'CENTRO PARA EL DESARROLLO DEL HÁBITAT Y LA CONSTRUCCIÓN',
    groupName: 'COMPLEJO PEDREGAL',
    municipality: 'MEDELLÍN',
    address: 'Calle 104 69-120 Barrio el Pedregal'
  },
  {
    id: '5-9204-cf',
    regionalCode: 5,
    centerCode: '9204',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO METALMECÁNICO',
    name: 'CENTRO DE TECNOLOGÍA DE LA MANUFACTURA AVANZADA',
    groupName: 'COMPLEJO PEDREGAL',
    municipality: 'MEDELLÍN',
    address: 'Diagonal 104 No 69-120 B/Pedregal'
  },
  {
    id: '5-9206-cf',
    regionalCode: 5,
    centerCode: '9206',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO NACIONAL TEXTIL',
    name: 'TECNOLÓGICO DE GESTIÓN INDUSTRIAL',
    groupName: 'COMPLEJO PEDREGAL',
    municipality: 'MEDELLÍN',
    address: 'Calle 104 69-120 Barrio el Pedregal'
  },
  {
    id: '5-9501-cf',
    regionalCode: 5,
    centerCode: '9501',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE CAUCASIA',
    name: 'COMPLEJO TECNOLÓGICO PARA LA GESTIÓN AGROEMPRESARIAL',
    groupName: 'COMPLEJO TECNOLÓGICO PARA LA GESTIÓN AGROEMPRESARIAL',
    municipality: 'CAUCASIA',
    address: 'Calle 31 Carrera 16 Diagonal al Hospital CLP'
  },
  {
    id: '5-9501-sub-srosa',
    regionalCode: 5,
    centerCode: '9501',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE SANTA ROSA DE OSOS',
    name: 'SUBSEDE SANTA ROSA DE OSOS',
    groupName: 'SUBSEDE SANTA ROSA DE OSOS',
    municipality: 'SANTA ROSA DE OSOS',
    address: 'Carrera 29 25-27'
  },
  {
    id: '5-9502-cf',
    regionalCode: 5,
    centerCode: '9502',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL PUERTO BERRÍO',
    name: 'COMPLEJO TECNOLÓGICO MINERO AGROEMPRESARIAL',
    groupName: 'COMPLEJO TECNOLÓGICO MINERO AGROEMPRESARIAL',
    municipality: 'PUERTO BERRÍO',
    address: 'Calle 43 20-137'
  },
  {
    id: '5-9502-sub-cisn',
    regionalCode: 5,
    centerCode: '9502',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE CISNEROS',
    name: 'SUBSEDE CISNEROS',
    groupName: 'SUBSEDE CISNEROS',
    municipality: 'CISNEROS',
    address: 'Calle 18 17-61'
  },
  {
    id: '5-9503-cf',
    regionalCode: 5,
    centerCode: '9503',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE RIONEGRO',
    name: 'CENTRO DE LA INNOVACIÓN, LA AGROINDUSTRIA Y EL TURISMO',
    groupName: 'CENTRO DE LA INNOVACIÓN, LA AGROINDUSTRIA Y EL TURISMO',
    municipality: 'RIONEGRO',
    address: 'Carrera 48 No. 49-62'
  },
  {
    id: '5-9503-sub-son',
    regionalCode: 5,
    centerCode: '9503',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE SONSÓN',
    name: 'SUBSEDE SONSÓN',
    groupName: 'SUBSEDE SONSÓN',
    municipality: 'SONSÓN',
    address: 'Calle 10 1-21 Barrio Chagualito'
  },
  {
    id: '5-9503-sub-gast',
    regionalCode: 5,
    centerCode: '9503',
    sedeType: 'Subsede',
    previousName: 'ESCUELA GASTRONÓMICA',
    name: 'ESCUELA GASTRONÓMICA',
    groupName: 'ESCUELA GASTRONÓMICA',
    municipality: 'RIONEGRO',
    address: 'Calle 43 No. 81-22'
  },
  {
    id: '5-9503-sub-zf',
    regionalCode: 5,
    centerCode: '9503',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE ZONA FRANCA',
    name: 'SUBSEDE ZONA FRANCA',
    groupName: 'SUBSEDE ZONA FRANCA',
    municipality: 'RIONEGRO',
    address: 'Vereda La Bodega, Zona Franca de Rionegro'
  },
  {
    id: '5-9504-cf',
    regionalCode: 5,
    centerCode: '9504',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL URABÁ',
    name: 'COMPLEJO TECNOLÓGICO AGROINDUSTRIAL, PECUARIO Y TURÍSTICO',
    groupName: 'COMPLEJO TECNOLÓGICO AGROINDUSTRIAL, PECUARIO Y TURÍSTICO',
    municipality: 'APARTADÓ',
    address: 'Km. 1 Salida a Turbo'
  },

  // 8 - ATLANTICO
  {
    id: '8-1010-reg',
    regionalCode: 8,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL ATLÁNTICO',
    name: 'DESPACHO REGIONAL ATLÁNTICO',
    groupName: 'REGIONAL ATLÁNTICO',
    municipality: 'BARRANQUILLA',
    address: 'Carrera 43 42-40'
  },
  {
    id: '8-9103-cf',
    regionalCode: 8,
    centerCode: '9103',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE ATENCIÓN SECTOR AGROPECUARIO',
    name: 'CENTRO PARA EL DESARROLLO AGROECOLÓGICO Y AGROINDUSTRIAL',
    groupName: 'REGIONAL ATLÁNTICO',
    municipality: 'BARRANQUILLA',
    address: 'Carrera 43 42-40'
  },
  {
    id: '8-9302-cf',
    regionalCode: 8,
    centerCode: '9302',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE COMERCIO Y SERVICIOS',
    name: 'CENTRO DE COMERCIO Y SERVICIOS',
    groupName: 'REGIONAL ATLÁNTICO',
    municipality: 'BARRANQUILLA',
    address: 'Carrera 43 42-40'
  },
  {
    id: '8-9103-sub-sab',
    regionalCode: 8,
    centerCode: '9103',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE SABANALARGA',
    name: 'SUBSEDE SABANALARGA',
    groupName: 'SUBSEDE SABANALARGA',
    municipality: 'SABANALARGA',
    address: 'Calle 9 # 19-120 Barrio Santander'
  },
  {
    id: '8-9207-cf',
    regionalCode: 8,
    centerCode: '9207',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO NACIONAL COLOMBO ALEMÁN',
    name: 'CENTRO NACIONAL COLOMBO ALEMÁN',
    groupName: 'SENA INDUSTRIAL',
    municipality: 'BARRANQUILLA',
    address: 'Calle 30 # 3E-164'
  },
  {
    id: '8-9208-cf',
    regionalCode: 8,
    centerCode: '9208',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO NACIONAL INDUSTRIAL Y DE AVIACIÓN',
    name: 'CENTRO INDUSTRIAL Y DE AVIACIÓN',
    groupName: 'SENA INDUSTRIAL',
    municipality: 'BARRANQUILLA',
    address: 'Calle 30 # 3E-164'
  },

  // 11 - DISTRITO CAPITAL
  {
    id: '11-1010-reg',
    regionalCode: 11,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL DISTRITO CAPITAL',
    name: 'DESPACHO REGIONAL DISTRITO CAPITAL',
    groupName: 'CALLE 65',
    municipality: 'BOGOTÁ',
    address: 'Cra 13 No 65-10, Pisos 1, 7 a 21'
  },
  {
    id: '11-9405-cf',
    regionalCode: 11,
    centerCode: '9405',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE SERVICIOS FINANCIEROS',
    name: 'CENTRO DE SERVICIOS FINANCIEROS',
    groupName: 'CALLE 65',
    municipality: 'BOGOTÁ',
    address: 'Cra 13 No 65-10, Pisos 1, 7 a 21'
  },
  {
    id: '11-101011-spe',
    regionalCode: 11,
    centerCode: '101011',
    sedeType: 'SPE',
    previousName: 'SPE',
    name: 'SERVICIO PÚBLICO DE EMPLEO CALLE 65',
    groupName: 'CALLE 65',
    municipality: 'BOGOTÁ',
    address: 'Calle 65 No. 11-70'
  },
  {
    id: '11-9209-cf',
    regionalCode: 11,
    centerCode: '9209',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE CONSTRUCCIÓN E INDUSTRIA DE LA MADERA',
    name: 'CENTRO DE TECNOLOGÍAS PARA LA CONSTRUCCIÓN Y LA MADERA',
    groupName: 'CENTRO DE TECNOLOGÍAS PARA LA CONSTRUCCIÓN Y LA MADERA',
    municipality: 'BOGOTÁ',
    address: 'Cra 18 A No. 2 - 18 Sur San Antonio'
  },
  {
    id: '11-9210-cf',
    regionalCode: 11,
    centerCode: '9210',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE ELECTRICIDAD Y ELECTRÓNICA',
    name: 'CENTRO DE ELECTRICIDAD, ELECTRÓNICA Y TELECOMUNICACIONES',
    groupName: 'COMPLEJO SUR BOGOTÁ',
    municipality: 'BOGOTÁ',
    address: 'Avenida 30 No 17 B Sur'
  },
  {
    id: '11-9212-cf',
    regionalCode: 11,
    centerCode: '9212',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE MANUFACTURA EN TEXTIL Y CUERO',
    name: 'CENTRO DE MANUFACTURA EN TEXTILES Y CUERO',
    groupName: 'COMPLEJO SUR BOGOTÁ',
    municipality: 'BOGOTÁ',
    address: 'Avenida 30 No 17 B Sur'
  },
  {
    id: '11-9214-cf',
    regionalCode: 11,
    centerCode: '9214',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO METALMECÁNICO',
    name: 'CENTRO METALMECÁNICO',
    groupName: 'COMPLEJO SUR BOGOTÁ',
    municipality: 'BOGOTÁ',
    address: 'Avenida 30 No 17 B Sur'
  },
  {
    id: '11-9215-cf',
    regionalCode: 11,
    centerCode: '9215',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE METALURGIA',
    name: 'CENTRO DE MATERIALES Y ENSAYOS',
    groupName: 'COMPLEJO SUR BOGOTÁ',
    municipality: 'BOGOTÁ',
    address: 'Avenida 30 No 17 B Sur'
  },
  {
    id: '11-9211-cf',
    regionalCode: 11,
    centerCode: '9211',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE GESTIÓN INDUSTRIAL',
    name: 'CENTRO DE GESTIÓN INDUSTRIAL',
    groupName: 'COMPLEJO PALOQUEMAO',
    municipality: 'BOGOTÁ',
    address: 'Carrera 31 No. 14 - 20'
  },
  {
    id: '11-9216-cf',
    regionalCode: 11,
    centerCode: '9216',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO NACIONAL COLOMBO ITALIANO',
    name: 'CENTRO DE DISEÑO Y METROLOGÍA',
    groupName: 'COMPLEJO PALOQUEMAO',
    municipality: 'BOGOTÁ',
    address: 'Carrera 31 No. 14 - 20'
  },
  {
    id: '11-9217-cf',
    regionalCode: 11,
    centerCode: '9217',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO NACIONAL DE INDUSTRIA GRÁFICA Y AFINES',
    name: 'CENTRO PARA LA INDUSTRIA DE LA COMUNICACIÓN GRÁFICA',
    groupName: 'COMPLEJO PALOQUEMAO',
    municipality: 'BOGOTÁ',
    address: 'Carrera 31 No. 14 - 20'
  },
  {
    id: '11-9406-cf',
    regionalCode: 11,
    centerCode: '9406',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO NACIONAL DE HOTELERÍA, TURISMO Y ALIMENTOS',
    name: 'CENTRO NACIONAL DE HOTELERÍA, TURISMO Y ALIMENTOS',
    groupName: 'COMPLEJO PALOQUEMAO',
    municipality: 'BOGOTÁ',
    address: 'Carrera 31 No. 14 - 20'
  },
  {
    id: '11-9406-sub-prial',
    regionalCode: 11,
    centerCode: '9406',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE PRIAL',
    name: 'SUBSEDE PRIAL',
    groupName: 'SUBSEDE PRIAL',
    municipality: 'BOGOTÁ',
    address: 'Carrera 32 No. 14 - 25'
  },
  {
    id: '11-9406-sub-alam-pl',
    regionalCode: 11,
    centerCode: '9406',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE ÁLAMOS - PLANTAS AGROINDUSTRIALES',
    name: 'SUBSEDE ÁLAMOS - PLANTAS AGROINDUSTRIALES',
    groupName: 'SUBSEDE ÁLAMOS',
    municipality: 'BOGOTÁ',
    address: 'Carrera 89 No. 62 - 35'
  },
  {
    id: '11-9406-sub-alam-alm',
    regionalCode: 11,
    centerCode: '9406',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE ALMACÉN ÁLAMOS',
    name: 'SUBSEDE ÁLAMOS',
    groupName: 'SUBSEDE ÁLAMOS',
    municipality: 'BOGOTÁ',
    address: 'Carrera 89 No. 62 - 35'
  },
  {
    id: '11-9403-cf',
    regionalCode: 11,
    centerCode: '9403',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE SERVICIOS DE SALUD',
    name: 'CENTRO DE FORMACIÓN DE TALENTO HUMANO EN SALUD',
    groupName: 'CENTRO DE FORMACIÓN DE TALENTO HUMANO EN SALUD',
    municipality: 'BOGOTÁ',
    address: 'Carrera 6 No. 45 - 52'
  },
  {
    id: '11-9403-sub-salud',
    regionalCode: 11,
    centerCode: '9403',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE SENA SALUD',
    name: 'SUBSEDE SENA SALUD',
    groupName: 'SUBSEDE SENA SALUD',
    municipality: 'BOGOTÁ',
    address: 'Carrera 7 No. 34 - 56'
  },
  {
    id: '11-9404-cf',
    regionalCode: 11,
    centerCode: '9404',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE SERVICIOS ADMINISTRATIVOS',
    name: 'CENTRO DE GESTIÓN ADMINISTRATIVA',
    groupName: 'CENTRO DE GESTIÓN ADMINISTRATIVA',
    municipality: 'BOGOTÁ',
    address: 'Avenida Caracas No. 13 - 88'
  },
  {
    id: '11-9508-sub-onasis',
    regionalCode: 11,
    centerCode: '9508',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - ONASIS',
    name: 'SUBSEDE - ONASIS',
    groupName: 'SUBSEDE - ONASIS',
    municipality: 'BOGOTÁ',
    address: 'Transversal 82 No. 44 - 37 Sur'
  },
  {
    id: '11-9303-sub-fontibon',
    regionalCode: 11,
    centerCode: '9303',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - FONTIBÓN',
    name: 'SUBSEDE - FONTIBÓN',
    groupName: 'SUBSEDE - FONTIBÓN',
    municipality: 'BOGOTÁ',
    address: 'Calle 19 A No. 96 C 32'
  },
  {
    id: '11-9508-sub-usme',
    regionalCode: 11,
    centerCode: '9508',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - USME',
    name: 'SUBSEDE - USME',
    groupName: 'SUBSEDE - USME',
    municipality: 'BOGOTÁ',
    address: 'Calle 91 Sur No. 01 B - 10 Este'
  },
  {
    id: '11-9508-sub-meissen',
    regionalCode: 11,
    centerCode: '9508',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - MEISEN',
    name: 'SUBSEDE - MEISEN',
    groupName: 'SUBSEDE - MEISEN',
    municipality: 'BOGOTÁ',
    address: 'Carrera 18 B No. 62 - 28 Sur'
  },
  {
    id: '11-9508-sub-suba',
    regionalCode: 11,
    centerCode: '9508',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - SUBA',
    name: 'SUBSEDE - SUBA',
    groupName: 'SUBSEDE - SUBA',
    municipality: 'BOGOTÁ',
    address: 'Carrera 116 A No. 133 B - 33'
  },
  {
    id: '11-9508-sub-usaquen',
    regionalCode: 11,
    centerCode: '9508',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE USAQUÉN',
    name: 'SUBSEDE USAQUÉN',
    groupName: 'SUBSEDE USAQUÉN',
    municipality: 'BOGOTÁ',
    address: 'Carrera 7 No. 153 A 05/07'
  },
  {
    id: '11-9508-cf',
    regionalCode: 11,
    centerCode: '9508',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE ATENCIÓN A BOGOTÁ - KENNEDY',
    name: 'CENTRO DE GESTIÓN Y FORTALECIMIENTO SOCIOEMPRESARIAL',
    groupName: 'CENTRO DE GESTIÓN Y FORTALECIMIENTO SOCIOEMPRESARIAL',
    municipality: 'BOGOTÁ',
    address: 'Transversal 78J No. 41D - 15 Sur'
  },
  {
    id: '11-101011-sub-med',
    regionalCode: 11,
    centerCode: '101011',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE CALLE 39 CON 14 (SERVICIO MÉDICO)',
    name: 'SUBSEDE CALLE 39 CON 14 (SERVICIO MÉDICO)',
    groupName: 'SUBSEDE CALLE 39 CON 14 (SERVICIO MÉDICO)',
    municipality: 'BOGOTÁ',
    address: 'Calle 39 A No. 14 - 76'
  },
  {
    id: '11-9303-cf',
    regionalCode: 11,
    centerCode: '9303',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE GESTIÓN COMERCIAL, MERCADEO Y TELEINFORMÁTICA',
    name: 'CENTRO DE GESTIÓN DE MERCADOS, LOGÍSTICA Y TECNOLOGÍAS DE LA INFORMACIÓN',
    groupName: 'CENTRO DE GESTIÓN DE MERCADOS, LOGÍSTICA Y TECNOLOGÍAS DE LA INFORMACIÓN',
    municipality: 'BOGOTÁ',
    address: 'Calle 52 No. 11 - 65'
  },
  {
    id: '11-9209-tp-soacha',
    regionalCode: 11,
    centerCode: '9209',
    sedeType: 'Centro de Formación',
    previousName: 'SEDE TECNOPARQUE CENTRAL SOACHA',
    name: 'CENTRO DE TECNOLOGÍAS PARA LA CONSTRUCCIÓN Y LA MADERA (NODO CAZUCÁ)',
    groupName: 'TECNOPARQUE CENTRAL SOACHA',
    municipality: 'SOACHA',
    address: 'Calle 8 No. 6-54 entrada 3 zona industrial Cazucá'
  },
  {
    id: '11-9213-tp-soacha',
    regionalCode: 11,
    centerCode: '9213',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE TECNOLOGÍAS DEL TRANSPORTE',
    name: 'CENTRO DE TECNOLOGÍAS DEL TRANSPORTE',
    groupName: 'TECNOPARQUE CENTRAL SOACHA',
    municipality: 'SOACHA',
    address: 'Calle 8 No. 6-54 entrada 3 zona industrial Cazucá'
  },
  {
    id: '11-9406-tp-soacha',
    regionalCode: 11,
    centerCode: '9406',
    sedeType: 'Centro de Formación',
    previousName: 'SEDE TECNOPARQUE CENTRAL SOACHA',
    name: 'CENTRO INDUSTRIAL Y DESARROLLO EMPRESARIAL DE SOACHA (REGISTRO NODO CAZUCÁ)',
    groupName: 'TECNOPARQUE CENTRAL SOACHA',
    municipality: 'SOACHA',
    address: 'Calle 8 No. 6-54 entrada 3 zona industrial Cazucá',
    note: 'En la tabla PDF original (pág. 8), los nombres de los códigos 9406 y 9232 aparecen cruzados en esta sede compartida.'
  },

  // 13 - BOLIVAR
  {
    id: '13-9304-sub-marques',
    regionalCode: 13,
    centerCode: '9304',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE CASA DEL MARQUÉS',
    name: 'SUBSEDE CASA DEL MARQUÉS',
    groupName: 'SUBSEDE CASA DEL MARQUÉS',
    municipality: 'CARTAGENA',
    address: 'Plaza de la Aduana'
  },
  {
    id: '13-1010-reg',
    regionalCode: 13,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL BOLÍVAR',
    name: 'DESPACHO REGIONAL BOLÍVAR',
    groupName: 'REGIONAL BOLÍVAR',
    municipality: 'CARRERA TRONCAL EL RODEO (CARTAGENA)',
    address: 'Ternera, vía a Turbaco; Km 1'
  },
  {
    id: '13-9104-cf',
    regionalCode: 13,
    centerCode: '9104',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO ATENCIÓN SECTOR AGROPECUARIO',
    name: 'CENTRO AGROEMPRESARIAL Y MINERO',
    groupName: 'REGIONAL BOLÍVAR',
    municipality: 'CARRERA TRONCAL EL RODEO (CARTAGENA)',
    address: 'Ternera, vía a Turbaco; Km 1'
  },
  {
    id: '13-9304-cf',
    regionalCode: 13,
    centerCode: '9304',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE COMERCIO Y SERVICIOS',
    name: 'CENTRO DE COMERCIO Y SERVICIOS',
    groupName: 'REGIONAL BOLÍVAR',
    municipality: 'CARRERA TRONCAL EL RODEO (CARTAGENA)',
    address: 'Ternera, vía a Turbaco; Km 1'
  },
  {
    id: '13-9104-sub-jacinto',
    regionalCode: 13,
    centerCode: '9104',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE SAN JACINTO',
    name: 'SUBSEDE SAN JACINTO',
    groupName: 'SUBSEDE SAN JACINTO',
    municipality: 'SAN JACINTO',
    address: 'Plaza Principal'
  },
  {
    id: '13-9105-cf',
    regionalCode: 13,
    centerCode: '9105',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO NÁUTICO PESQUERO',
    name: 'CENTRO NÁUTICO INTERNACIONAL, FLUVIAL Y PORTUARIO',
    groupName: 'CENTRO NÁUTICO INTERNACIONAL, FLUVIAL Y PORTUARIO',
    municipality: 'CARTAGENA',
    address: 'Mamonal Km 5'
  },
  {
    id: '13-9218-cf',
    regionalCode: 13,
    centerCode: '9218',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO INDUSTRIAL',
    name: 'CENTRO PARA LA INDUSTRIA PETROQUÍMICA',
    groupName: 'CENTRO PARA LA INDUSTRIA PETROQUÍMICA',
    municipality: 'CARTAGENA',
    address: 'Av. Pedro de Heredia, sector Tesca'
  },
  {
    id: '13-9104-ofi-spablo',
    regionalCode: 13,
    centerCode: '9104',
    sedeType: 'Oficina de Negocios',
    previousName: 'SEDE SAN PABLO',
    name: 'OFICINA DE NEGOCIOS · SEDE SAN PABLO',
    groupName: 'OFICINA DE NEGOCIOS',
    municipality: 'SAN PABLO',
    address: 'Sede de la Asociación de Palmicultores'
  },
  {
    id: '13-9104-ofi-mompox',
    regionalCode: 13,
    centerCode: '9104',
    sedeType: 'Oficina de Negocios',
    previousName: 'SEDE MOMPOX',
    name: 'OFICINA DE NEGOCIOS · SEDE MOMPOX',
    groupName: 'OFICINA DE NEGOCIOS',
    municipality: 'MOMPOX',
    address: 'Plaza de la Libertad - Palacio Municipal'
  },
  {
    id: '13-9104-ofi-magangue',
    regionalCode: 13,
    centerCode: '9104',
    sedeType: 'Oficina de Negocios',
    previousName: 'SEDE MAGANGUÉ',
    name: 'OFICINA DE NEGOCIOS · SEDE MAGANGUÉ',
    groupName: 'OFICINA DE NEGOCIOS',
    municipality: 'MAGANGUÉ',
    address: 'Cra 4 No. 12-12 donde funciona la Cámara de Comercio'
  },

  // 15 - BOYACA
  {
    id: '15-9514-sub-chiq',
    regionalCode: 15,
    centerCode: '9514',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE CHIQUINQUIRÁ',
    name: 'SUBSEDE CHIQUINQUIRÁ',
    groupName: 'SUBSEDE CHIQUINQUIRÁ',
    municipality: 'CHIQUINQUIRÁ',
    address: 'Carrera 8a No 14-64'
  },
  {
    id: '15-9514-sub-duit',
    regionalCode: 15,
    centerCode: '9514',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE DUITAMA - CIUDADELA INDUSTRIAL',
    name: 'SUBSEDE DUITAMA - CIUDADELA INDUSTRIAL',
    groupName: 'SUBSEDE DUITAMA - CIUDADELA INDUSTRIAL',
    municipality: 'DUITAMA',
    address: 'Ciudadela Industrial (Espacio del SENA)'
  },
  {
    id: '15-1010-reg',
    regionalCode: 15,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL BOYACÁ',
    name: 'DESPACHO REGIONAL BOYACÁ',
    groupName: 'REGIONAL BOYACÁ',
    municipality: 'SOGAMOSO',
    address: 'Carrera 12 No 55 A-51'
  },
  {
    id: '15-9514-cf',
    regionalCode: 15,
    centerCode: '9514',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE SOGAMOSO',
    name: 'CENTRO INDUSTRIAL DE MANTENIMIENTO Y MANUFACTURA',
    groupName: 'REGIONAL BOYACÁ',
    municipality: 'SOGAMOSO',
    address: 'Carrera 12 No 55 A-51'
  },
  {
    id: '15-9110-cf',
    regionalCode: 15,
    centerCode: '9110',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO ATENCIÓN SECTOR AGROPECUARIO',
    name: 'CENTRO DE DESARROLLO AGROPECUARIO Y AGROINDUSTRIAL',
    groupName: 'CENTRO DE DESARROLLO AGROPECUARIO Y AGROINDUSTRIAL',
    municipality: 'DUITAMA',
    address: 'KM 1 Vía Duitama - Pantano de Vargas'
  },
  {
    id: '15-9110-sub-planta',
    regionalCode: 15,
    centerCode: '9110',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE PLANTA AGROINDUSTRIAL',
    name: 'SUBSEDE PLANTA AGROINDUSTRIAL',
    groupName: 'CENTRO DE DESARROLLO AGROPECUARIO Y AGROINDUSTRIAL',
    municipality: 'DUITAMA',
    address: 'KM 1 Vía Duitama - Pantano de Vargas'
  },
  {
    id: '15-9111-cf',
    regionalCode: 15,
    centerCode: '9111',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO NACIONAL MINERO',
    name: 'CENTRO MINERO',
    groupName: 'CENTRO MINERO',
    municipality: 'MORCÁ',
    address: 'Vereda Morcá Sogamoso'
  },
  {
    id: '15-9305-cf',
    regionalCode: 15,
    centerCode: '9305',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE COMERCIO Y SERVICIOS',
    name: 'CENTRO DE GESTIÓN ADMINISTRATIVA Y FORTALECIMIENTO EMPRESARIAL',
    groupName: 'CENTRO DE GESTIÓN ADMINISTRATIVA Y FORTALECIMIENTO EMPRESARIAL',
    municipality: 'TUNJA',
    address: 'Calle 19 No 12 - 29'
  },
  {
    id: '15-9305-sub-moniq',
    regionalCode: 15,
    centerCode: '9305',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE MONIQUIRÁ',
    name: 'SUBSEDE MONIQUIRÁ',
    groupName: 'SUBSEDE MONIQUIRÁ',
    municipality: 'MONIQUIRÁ',
    address: 'Carrera 3A No 16 -02'
  },
  {
    id: '15-9305-spe',
    regionalCode: 15,
    centerCode: '9305',
    sedeType: 'SPE',
    previousName: 'SPE',
    name: 'SERVICIO PÚBLICO DE EMPLEO TUNJA',
    groupName: 'SERVICIO PÚBLICO DE EMPLEO TUNJA',
    municipality: 'TUNJA',
    address: 'Carrera 9 No 28 - 34'
  },

  // 17 - CALDAS
  {
    id: '17-1010-reg',
    regionalCode: 17,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL CALDAS',
    name: 'DESPACHO REGIONAL CALDAS',
    groupName: 'REGIONAL CALDAS',
    municipality: 'MANIZALES',
    address: 'Km. 10 Vía al Magdalena'
  },
  {
    id: '17-9112-cf',
    regionalCode: 17,
    centerCode: '9112',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO ATENCIÓN SECTOR AGROPECUARIO',
    name: 'CENTRO PARA LA FORMACIÓN CAFETERA',
    groupName: 'REGIONAL CALDAS',
    municipality: 'MANIZALES',
    address: 'Km. 10 Vía al Magdalena'
  },
  {
    id: '17-9219-cf',
    regionalCode: 17,
    centerCode: '9219',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE AUTOMATIZACIÓN INDUSTRIAL',
    name: 'CENTRO DE AUTOMATIZACIÓN INDUSTRIAL',
    groupName: 'REGIONAL CALDAS',
    municipality: 'MANIZALES',
    address: 'Km. 10 Vía al Magdalena'
  },
  {
    id: '17-9220-cf',
    regionalCode: 17,
    centerCode: '9220',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE INDUSTRIA',
    name: 'CENTRO DE PROCESOS INDUSTRIALES',
    groupName: 'REGIONAL CALDAS',
    municipality: 'MANIZALES',
    address: 'Km. 10 Vía al Magdalena'
  },
  {
    id: '17-9306-cf',
    regionalCode: 17,
    centerCode: '9306',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE COMERCIO Y SERVICIOS',
    name: 'CENTRO DE COMERCIO Y SERVICIOS',
    groupName: 'REGIONAL CALDAS',
    municipality: 'MANIZALES',
    address: 'Km. 10 Vía al Magdalena'
  },
  {
    id: '17-101017-spe',
    regionalCode: 17,
    centerCode: '101017',
    sedeType: 'SPE',
    previousName: 'SPE',
    name: 'SERVICIO PÚBLICO DE EMPLEO MANIZALES',
    groupName: 'SERVICIO PÚBLICO DE EMPLEO MANIZALES',
    municipality: 'MANIZALES',
    address: 'Carrera 23 25-32 Ed. Esponsión Piso 3'
  },
  {
    id: '17-9515-sub-pboy',
    regionalCode: 17,
    centerCode: '9515',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE PUERTO BOYACÁ',
    name: 'SUBSEDE PUERTO BOYACÁ',
    groupName: 'SUBSEDE PUERTO BOYACÁ',
    municipality: 'PUERTO BOYACÁ',
    address: 'Salida a La Dorada'
  },
  {
    id: '17-9515-cf',
    regionalCode: 17,
    centerCode: '9515',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE LA DORADA',
    name: 'CENTRO PECUARIO Y AGROEMPRESARIAL',
    groupName: 'CENTRO PECUARIO Y AGROEMPRESARIAL',
    municipality: 'LA DORADA',
    address: 'Calle 41 Carrera 1a. Barrio Alfonso López'
  },

  // 18 - CAQUETA
  {
    id: '18-1010-reg',
    regionalCode: 18,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL CAQUETÁ',
    name: 'DESPACHO REGIONAL CAQUETÁ',
    groupName: 'REGIONAL CAQUETÁ',
    municipality: 'FLORENCIA',
    address: 'Kilómetro 3 Vía Aeropuerto'
  },
  {
    id: '18-9516-cf',
    regionalCode: 18,
    centerCode: '9516',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE FLORENCIA',
    name: 'CENTRO TECNOLÓGICO DE LA AMAZONÍA',
    groupName: 'REGIONAL CAQUETÁ',
    municipality: 'FLORENCIA',
    address: 'Kilómetro 3 Vía Aeropuerto'
  },
  {
    id: '18-9516-sub-svic',
    regionalCode: 18,
    centerCode: '9516',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE SAN VICENTE DEL CAGUÁN',
    name: 'SUBSEDE SAN VICENTE DEL CAGUÁN',
    groupName: 'SUBSEDE SAN VICENTE DEL CAGUÁN',
    municipality: 'SAN VICENTE DEL CAGUÁN',
    address: 'Calle 4 No. 3-12'
  },

  // 19 - CAUCA
  {
    id: '19-1010-reg',
    regionalCode: 19,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL CAUCA',
    name: 'DESPACHO REGIONAL CAUCA',
    groupName: 'REGIONAL CAUCA',
    municipality: 'POPAYÁN',
    address: 'Calle 4 #2-80'
  },
  {
    id: '19-9113-cf',
    regionalCode: 19,
    centerCode: '9113',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO ATENCIÓN SECTOR AGROPECUARIO',
    name: 'CENTRO AGROPECUARIO',
    groupName: 'AGROINDUSTRIAL POPAYÁN',
    municipality: 'POPAYÁN',
    address: 'Carrera 9 #69-00 Avenida Panamericana'
  },
  {
    id: '19-9221-cf',
    regionalCode: 19,
    centerCode: '9221',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO INDUSTRIAL',
    name: 'CENTRO DE TELEINFORMÁTICA Y PRODUCCIÓN INDUSTRIAL',
    groupName: 'AGROINDUSTRIAL POPAYÁN',
    municipality: 'POPAYÁN',
    address: 'Carrera 9 #69-00 Avenida Panamericana'
  },
  {
    id: '19-9221-sub-sant',
    regionalCode: 19,
    centerCode: '9221',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - SANTANDER DE QUILICHAO',
    name: 'SUBSEDE - SANTANDER DE QUILICHAO',
    groupName: 'SUBSEDE - SANTANDER DE QUILICHAO',
    municipality: 'SANTANDER DE QUILICHAO',
    address: 'Carrera 11 6-31'
  },
  {
    id: '19-9307-cf',
    regionalCode: 19,
    centerCode: '9307',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE COMERCIO Y SERVICIOS',
    name: 'CENTRO DE COMERCIO Y SERVICIOS',
    groupName: 'CENTRO DE COMERCIO Y SERVICIOS',
    municipality: 'POPAYÁN',
    address: 'Calle 4 #2-67'
  },
  {
    id: '19-9113-sub-guapi',
    regionalCode: 19,
    centerCode: '9113',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE GUAPI',
    name: 'SUBSEDE GUAPI',
    groupName: 'SUBSEDE GUAPI',
    municipality: 'GUAPI',
    address: 'Calle 13 - Barrio el Jardín - Vía al Aeropuerto'
  },

  // 20 - CESAR
  {
    id: '20-1010-reg',
    regionalCode: 20,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL CESAR',
    name: 'DESPACHO REGIONAL CESAR',
    groupName: 'REGIONAL CESAR',
    municipality: 'VALLEDUPAR',
    address: 'Carrera 19 entre calle 14 y 15'
  },
  {
    id: '20-9521-cf',
    regionalCode: 20,
    centerCode: '9521',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL VALLEDUPAR',
    name: 'CENTRO DE OPERACIÓN Y MANTENIMIENTO MINERO',
    groupName: 'REGIONAL CESAR',
    municipality: 'VALLEDUPAR',
    address: 'Carrera 19 entre calle 14 y 15'
  },
  {
    id: '20-9521-sub-jagua',
    regionalCode: 20,
    centerCode: '9521',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE JAGUA DE IBIRICO',
    name: 'SUBSEDE JAGUA DE IBIRICO',
    groupName: 'SUBSEDE JAGUA DE IBIRICO',
    municipality: 'JAGUA DE IBIRICO',
    address: 'Diagonal 4 transversal 6 esquina'
  },
  {
    id: '20-9521-sub-cdv',
    regionalCode: 20,
    centerCode: '9521',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE CDV',
    name: 'SUBSEDE CDV',
    groupName: 'SUBSEDE CDV',
    municipality: 'VALLEDUPAR',
    address: 'Diagonal 18 a Entre Calle 30 y 31 (Barrio Fundadores - Sabanas del Valle)'
  },
  {
    id: '20-9114-cf',
    regionalCode: 20,
    centerCode: '9114',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO AGROPECUARIO DEL CESAR',
    name: 'CENTRO BIOTECNOLÓGICO DEL CARIBE',
    groupName: 'CENTRO BIOTECNOLÓGICO DEL CARIBE',
    municipality: 'VALLEDUPAR',
    address: 'Kilómetro 7 Vía a La Paz'
  },
  {
    id: '20-9520-cf',
    regionalCode: 20,
    centerCode: '9520',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE AGUACHICA',
    name: 'CENTRO AGROEMPRESARIAL',
    groupName: 'CENTRO AGROEMPRESARIAL',
    municipality: 'AGUACHICA',
    address: 'Kilómetro 1 Vía Bucaramanga'
  },

  // 23 - CORDOBA
  {
    id: '23-1010-reg',
    regionalCode: 23,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL CÓRDOBA',
    name: 'DESPACHO REGIONAL CÓRDOBA',
    groupName: 'REGIONAL CÓRDOBA',
    municipality: 'MONTERÍA',
    address: 'Av. Circunvalar Cls. 24 y 27'
  },
  {
    id: '23-9523-cf',
    regionalCode: 23,
    centerCode: '9523',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE MONTERÍA',
    name: 'CENTRO DE COMERCIO, INDUSTRIA Y TURISMO DE CÓRDOBA',
    groupName: 'REGIONAL CÓRDOBA',
    municipality: 'MONTERÍA',
    address: 'Av. Circunvalar Cls. 24 y 27'
  },
  {
    id: '23-9523-sub-lorica',
    regionalCode: 23,
    centerCode: '9523',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - LORICA',
    name: 'SUBSEDE - LORICA',
    groupName: 'SUBSEDE - LORICA',
    municipality: 'LORICA',
    address: 'Kra 9 No. 1-35 Antigua Planta de Hielo'
  },
  {
    id: '23-9115-cf',
    regionalCode: 23,
    centerCode: '9115',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO AGROPECUARIO EL PORVENIR',
    name: 'CENTRO AGROPECUARIO Y DE BIOTECNOLOGÍA EL PORVENIR',
    groupName: 'CENTRO AGROPECUARIO Y DE BIOTECNOLOGÍA EL PORVENIR',
    municipality: 'KM 35 SANTA ISABEL (MONTERÍA)',
    address: 'Vía Santa Isabel Km. 7'
  },

  // 25 - CUNDINAMARCA
  {
    id: '25-1010-reg',
    regionalCode: 25,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL CUNDINAMARCA',
    name: 'DESPACHO REGIONAL CUNDINAMARCA',
    groupName: 'REGIONAL CUNDINAMARCA',
    municipality: 'BOGOTÁ',
    address: 'Avenida 42 No 21A-24'
  },
  {
    id: '25-9509-cf',
    regionalCode: 25,
    centerCode: '9509',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO ATENCIÓN OCCIDENTE CUNDINAMARCA',
    name: 'CENTRO DE DESARROLLO AGROINDUSTRIAL Y EMPRESARIAL',
    groupName: 'CENTRO DE DESARROLLO AGROINDUSTRIAL Y EMPRESARIAL',
    municipality: 'VILLETA',
    address: 'Calle 2 No. 13-03 Barrio San Rafael'
  },
  {
    id: '25-9509-sub-pacho',
    regionalCode: 25,
    centerCode: '9509',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - PACHO',
    name: 'SUBSEDE - PACHO',
    groupName: 'SUBSEDE - PACHO',
    municipality: 'PACHO',
    address: 'SENA Vereda Llano de la Hacienda'
  },
  {
    id: '25-9509-sub-psalgar',
    regionalCode: 25,
    centerCode: '9509',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - PUERTO SALGAR',
    name: 'SUBSEDE - PUERTO SALGAR',
    groupName: 'SUBSEDE - PUERTO SALGAR',
    municipality: 'PUERTO SALGAR',
    address: 'Transv 8 No. 5-43 Barrio la Consolata'
  },
  {
    id: '25-9509-sub-sjuan',
    regionalCode: 25,
    centerCode: '9509',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - SAN JUAN DE RÍO SECO',
    name: 'SUBSEDE - SAN JUAN DE RÍO SECO',
    groupName: 'SUBSEDE - SAN JUAN DE RÍO SECO',
    municipality: 'SAN JUAN DE RÍO SECO',
    address: 'Carrera 6 No. 6-13'
  },
  {
    id: '25-9510-cf',
    regionalCode: 25,
    centerCode: '9510',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL FUSAGASUGÁ',
    name: 'CENTRO AGROECOLÓGICO Y EMPRESARIAL',
    groupName: 'CENTRO AGROECOLÓGICO Y EMPRESARIAL',
    municipality: 'FUSAGASUGÁ',
    address: 'Avenida Manuel H Cárdenas Calle 16'
  },
  {
    id: '25-9510-sub-choachi',
    regionalCode: 25,
    centerCode: '9510',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - CHOACHÍ',
    name: 'SUBSEDE - CHOACHÍ',
    groupName: 'SUBSEDE - CHOACHÍ',
    municipality: 'CHOACHÍ',
    address: 'Calle 3 Carrera 3 Alcaldía Choachí'
  },
  {
    id: '25-9511-cf',
    regionalCode: 25,
    centerCode: '9511',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL GIRARDOT',
    name: 'CENTRO DE LA TECNOLOGÍA DEL DISEÑO Y LA PRODUCTIVIDAD EMPRESARIAL',
    groupName: 'CENTRO DE LA TECNOLOGÍA DEL DISEÑO Y LA PRODUCTIVIDAD EMPRESARIAL',
    municipality: 'GIRARDOT',
    address: 'Carrera 10 No 30-04'
  },
  {
    id: '25-9511-sub-altos',
    regionalCode: 25,
    centerCode: '9511',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - ALTOS DE LA CRUZ',
    name: 'SUBSEDE - ALTOS DE LA CRUZ',
    groupName: 'SUBSEDE - ALTOS DE LA CRUZ',
    municipality: 'ALTOS DE LA CRUZ',
    address: 'Alto de las Rosas SENA'
  },
  {
    id: '25-9512-cf',
    regionalCode: 25,
    centerCode: '9512',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL MOSQUERA',
    name: 'CENTRO DE BIOTECNOLOGÍA AGROPECUARIA',
    groupName: 'CENTRO DE BIOTECNOLOGÍA AGROPECUARIA',
    municipality: 'MOSQUERA',
    address: 'Km 7 Vía Mosquera'
  },
  {
    id: '25-9512-sub-faca',
    regionalCode: 25,
    centerCode: '9512',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - FACATATIVÁ',
    name: 'SUBSEDE - FACATATIVÁ',
    groupName: 'SUBSEDE - FACATATIVÁ',
    municipality: 'FACATATIVÁ',
    address: 'Calle 3 No 1-86'
  },
  {
    id: '25-9232-cf',
    regionalCode: 25,
    centerCode: '9232',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE FORMACIÓN SOACHA',
    name: 'CENTRO INDUSTRIAL Y DESARROLLO EMPRESARIAL DE SOACHA',
    groupName: 'CENTRO INDUSTRIAL Y DESARROLLO EMPRESARIAL DE SOACHA',
    municipality: 'SOACHA',
    address: 'Carrera 7 No 14-41 Centro Casa Cultura'
  },
  {
    id: '25-9513-cf',
    regionalCode: 25,
    centerCode: '9513',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL NORORIENTE CUNDINAMARCA',
    name: 'CENTRO DE DESARROLLO AGROEMPRESARIAL',
    groupName: 'CENTRO DE DESARROLLO AGROEMPRESARIAL',
    municipality: 'CHÍA',
    address: 'Carrera 9 No 11-34'
  },
  {
    id: '25-9513-sub-ubate',
    regionalCode: 25,
    centerCode: '9513',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - UBATÉ',
    name: 'SUBSEDE - UBATÉ',
    groupName: 'SUBSEDE - UBATÉ',
    municipality: 'UBATÉ',
    address: 'Km 3 Vía Ubaté-Zipaquirá (Ingeominas)'
  },
  {
    id: '25-9513-sub-cajica',
    regionalCode: 25,
    centerCode: '9513',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - CAJICÁ',
    name: 'SUBSEDE - CAJICÁ',
    groupName: 'SUBSEDE - CAJICÁ',
    municipality: 'CAJICÁ',
    address: 'Politécnico Sabana-Centro Km 2 Vía Cajicá - Tabio'
  },
  {
    id: '25-9513-sub-calera',
    regionalCode: 25,
    centerCode: '9513',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - LA CALERA',
    name: 'SUBSEDE - LA CALERA',
    groupName: 'SUBSEDE - LA CALERA',
    municipality: 'LA CALERA',
    address: 'Calle 3 No 4-59 Casa de la Cultura'
  },
  {
    id: '25-9513-sub-zipa',
    regionalCode: 25,
    centerCode: '9513',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - ZIPAQUIRÁ',
    name: 'SUBSEDE - ZIPAQUIRÁ',
    groupName: 'SUBSEDE - ZIPAQUIRÁ',
    municipality: 'ZIPAQUIRÁ',
    address: 'Escuela Nueva Argentina Carrera 11 No 18-83 Barrio El Prado'
  },
  {
    id: '25-9513-sub-tocancipa',
    regionalCode: 25,
    centerCode: '9513',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE - TOCANCIPÁ',
    name: 'SUBSEDE - TOCANCIPÁ',
    groupName: 'SUBSEDE - TOCANCIPÁ',
    municipality: 'TOCANCIPÁ',
    address: 'Carrera 4 No 10-80 Seminario Menor 2 Puente Peatonal'
  },
  {
    id: '25-9232-tp-soacha',
    regionalCode: 25,
    centerCode: '9232',
    sedeType: 'Centro de Formación',
    previousName: 'SEDE TECNOPARQUE CENTRAL SOACHA',
    name: 'CENTRO INDUSTRIAL Y DESARROLLO EMPRESARIAL DE SOACHA (SEDE CAZUCÁ)',
    groupName: 'TECNOPARQUE CENTRAL SOACHA',
    municipality: 'SOACHA',
    address: 'Calle 8 No. 6-54 entrada 3 zona industrial Cazucá',
    note: 'Sede compartida con Tecnoparque Central Soacha.'
  },

  // 27 - CHOCO
  {
    id: '27-1010-reg',
    regionalCode: 27,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL CHOCÓ',
    name: 'DESPACHO REGIONAL CHOCÓ',
    groupName: 'REGIONAL CHOCÓ',
    municipality: 'QUIBDÓ',
    address: 'Cra. 1 No 28 - 71'
  },
  {
    id: '27-9522-cf',
    regionalCode: 27,
    centerCode: '9522',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE QUIBDÓ',
    name: 'CENTRO DE RECURSOS NATURALES, INDUSTRIA Y BIODIVERSIDAD',
    groupName: 'REGIONAL CHOCÓ',
    municipality: 'QUIBDÓ',
    address: 'Cra. 1 No 28 - 71'
  },
  {
    id: '27-9522-sub-condoto',
    regionalCode: 27,
    centerCode: '9522',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE CONDOTO',
    name: 'SUBSEDE CONDOTO',
    groupName: 'SUBSEDE CONDOTO',
    municipality: 'CONDOTO',
    address: 'Barrio Las Américas'
  },
  {
    id: '27-9522-sub-jardin',
    regionalCode: 27,
    centerCode: '9522',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE BARRIO JARDÍN',
    name: 'SUBSEDE BARRIO JARDÍN',
    groupName: 'SUBSEDE BARRIO JARDÍN',
    municipality: 'QUIBDÓ',
    address: 'Cra. 25 No. 21B - 99'
  },

  // 41 - HUILA
  {
    id: '41-1010-reg',
    regionalCode: 41,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL HUILA',
    name: 'DESPACHO REGIONAL HUILA',
    groupName: 'REGIONAL HUILA',
    municipality: 'NEIVA',
    address: 'Carrera 5 Av La Toma'
  },
  {
    id: '41-9527-cf',
    regionalCode: 41,
    centerCode: '9527',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DEL NORTE',
    name: 'CENTRO DE LA INDUSTRIA, LA EMPRESA Y LOS SERVICIOS',
    groupName: 'REGIONAL HUILA',
    municipality: 'NEIVA',
    address: 'Carrera 5 Av La Toma'
  },
  {
    id: '41-9527-sub-ind',
    regionalCode: 41,
    centerCode: '9527',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE INDUSTRIAL',
    name: 'SUBSEDE INDUSTRIAL',
    groupName: 'SUBSEDE INDUSTRIAL',
    municipality: 'NEIVA',
    address: 'Calle 66 No 8 - 25'
  },
  {
    id: '41-9116-cf',
    regionalCode: 41,
    centerCode: '9116',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO AGROPECUARIO LA ANGOSTURA',
    name: 'CENTRO DE FORMACIÓN AGROINDUSTRIAL',
    groupName: 'CENTRO DE FORMACIÓN AGROINDUSTRIAL',
    municipality: 'CAMPOALEGRE',
    address: 'Km 8 Vía al Sur'
  },
  {
    id: '41-9525-cf',
    regionalCode: 41,
    centerCode: '9525',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL CENTRAL',
    name: 'CENTRO AGROEMPRESARIAL Y DESARROLLO PECUARIO DEL HUILA',
    groupName: 'CENTRO AGROEMPRESARIAL Y DESARROLLO PECUARIO DEL HUILA',
    municipality: 'GARZÓN',
    address: 'Carrera 10 No 11-22'
  },
  {
    id: '41-9526-cf',
    regionalCode: 41,
    centerCode: '9526',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE LA PLATA',
    name: 'CENTRO DE DESARROLLO AGROEMPRESARIAL Y TURÍSTICO DEL HUILA',
    groupName: 'CENTRO DE DESARROLLO AGROEMPRESARIAL Y TURÍSTICO DEL HUILA',
    municipality: 'LA PLATA',
    address: 'Calle 6 Carrera 7 (Esquina)'
  },
  {
    id: '41-9528-cf',
    regionalCode: 41,
    centerCode: '9528',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DEL SUR',
    name: 'CENTRO DE GESTIÓN Y DESARROLLO SOSTENIBLE SURCOLOMBIANO',
    groupName: 'CENTRO DE GESTIÓN Y DESARROLLO SOSTENIBLE SURCOLOMBIANO',
    municipality: 'PITALITO',
    address: 'Carrera 8 No 7 - 53'
  },
  {
    id: '41-9528-sub-yamboro',
    regionalCode: 41,
    centerCode: '9528',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE GRANJA YAMBORÓ',
    name: 'SUBSEDE GRANJA YAMBORÓ',
    groupName: 'SUBSEDE GRANJA YAMBORÓ',
    municipality: 'PITALITO',
    address: 'Área rural a 7 kms de la Sede Principal. Vereda Aguadas'
  },

  // 44 - GUAJIRA
  {
    id: '44-1010-reg',
    regionalCode: 44,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL GUAJIRA',
    name: 'DESPACHO REGIONAL GUAJIRA',
    groupName: 'REGIONAL GUAJIRA',
    municipality: 'RIOHACHA',
    address: 'Avenida Aeropuerto Calle 21'
  },
  {
    id: '44-9222-cf',
    regionalCode: 44,
    centerCode: '9222',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO INDUSTRIAL Y COMERCIAL DE RIOHACHA',
    name: 'CENTRO INDUSTRIAL Y DE ENERGÍAS ALTERNATIVAS',
    groupName: 'REGIONAL GUAJIRA',
    municipality: 'RIOHACHA',
    address: 'Avenida Aeropuerto Calle 21'
  },
  {
    id: '44-9222-sub-ind',
    regionalCode: 44,
    centerCode: '9222',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE INDUSTRIAL',
    name: 'SUBSEDE INDUSTRIAL',
    groupName: 'SUBSEDE INDUSTRIAL',
    municipality: 'RIOHACHA',
    address: 'Kilómetro 5 salida a Maicao'
  },
  {
    id: '44-9222-sub-maicao',
    regionalCode: 44,
    centerCode: '9222',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE CENTRO MULTISECTORIAL MAICAO',
    name: 'SUBSEDE CENTRO MULTISECTORIAL MAICAO',
    groupName: 'SUBSEDE CENTRO MULTISECTORIAL MAICAO',
    municipality: 'MAICAO',
    address: 'Calle 16 # 44 - 46 Troncal del Caribe'
  },
  {
    id: '44-9222-sub-cerrejon',
    regionalCode: 44,
    centerCode: '9222',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE LA MINA - CERREJÓN',
    name: 'SUBSEDE LA MINA - CERREJÓN',
    groupName: 'SUBSEDE LA MINA - CERREJÓN',
    municipality: 'ALBANIA',
    address: 'Mina El Cerrejón'
  },
  {
    id: '44-9524-cf',
    regionalCode: 44,
    centerCode: '9524',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE LA GUAJIRA',
    name: 'CENTRO AGROEMPRESARIAL Y ACUÍCOLA',
    groupName: 'CENTRO AGROEMPRESARIAL Y ACUÍCOLA',
    municipality: 'FONSECA',
    address: 'Kilómetro 1 Salida a Barrancas'
  },

  // 47 - MAGDALENA
  {
    id: '47-1010-reg',
    regionalCode: 47,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL MAGDALENA',
    name: 'DESPACHO REGIONAL MAGDALENA',
    groupName: 'REGIONAL MAGDALENA',
    municipality: 'SANTA MARTA',
    address: 'Avenida del Ferrocarril # 27-97 Santa Marta'
  },
  {
    id: '47-9529-cf',
    regionalCode: 47,
    centerCode: '9529',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL',
    name: 'CENTRO DE LOGÍSTICA Y PROMOCIÓN ECOTURÍSTICA DEL MAGDALENA',
    groupName: 'REGIONAL MAGDALENA',
    municipality: 'SANTA MARTA',
    address: 'Avenida del Ferrocarril # 27-97 Santa Marta'
  },
  {
    id: '47-9529-sub-ipc',
    regionalCode: 47,
    centerCode: '9529',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE IPC',
    name: 'SUBSEDE IPC',
    groupName: 'SUBSEDE IPC',
    municipality: 'SANTA MARTA',
    address: 'Calle 34 Carrera 14 Las Américas'
  },
  {
    id: '47-9529-sub-fund',
    regionalCode: 47,
    centerCode: '9529',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE FUNDACIÓN',
    name: 'SUBSEDE FUNDACIÓN',
    groupName: 'SUBSEDE FUNDACIÓN',
    municipality: 'FUNDACIÓN',
    address: 'Calle 3 Carrera 4a Esquina Antiguo Hotel Chimila Fundación'
  },
  {
    id: '47-9118-cf',
    regionalCode: 47,
    centerCode: '9118',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO AGROPECUARIO DE GAIRA',
    name: 'CENTRO ACUÍCOLA Y AGROINDUSTRIAL DE GAIRA',
    groupName: 'CENTRO ACUÍCOLA Y AGROINDUSTRIAL DE GAIRA',
    municipality: 'GAIRA',
    address: 'Kilómetro 6 Vía Gaira'
  },

  // 50 - META
  {
    id: '50-1010-reg',
    regionalCode: 50,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL META',
    name: 'DESPACHO REGIONAL META',
    groupName: 'REGIONAL META',
    municipality: 'VILLAVICENCIO',
    address: 'Km 1 Vía Acacías'
  },
  {
    id: '50-9532-cf',
    regionalCode: 50,
    centerCode: '9532',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE VILLAVICENCIO',
    name: 'CENTRO DE INDUSTRIA Y SERVICIOS DEL META',
    groupName: 'REGIONAL META',
    municipality: 'VILLAVICENCIO',
    address: 'Km 1 Vía Acacías'
  },
  {
    id: '50-9532-sub-granada',
    regionalCode: 50,
    centerCode: '9532',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE GRANADA',
    name: 'SUBSEDE GRANADA',
    groupName: 'SUBSEDE GRANADA',
    municipality: 'GRANADA',
    address: 'Cra. 13 No 15 - 79'
  },
  {
    id: '50-9117-cf',
    regionalCode: 50,
    centerCode: '9117',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO AGROPECUARIO EL HACHÓN',
    name: 'CENTRO AGROINDUSTRIAL DEL META',
    groupName: 'CENTRO AGROINDUSTRIAL DEL META',
    municipality: 'PUERTO LÓPEZ',
    address: 'Km. 17 Vía Puerto López'
  },
  {
    id: '50-9117-sub-naranjos',
    regionalCode: 50,
    centerCode: '9117',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE LOS NARANJOS',
    name: 'SUBSEDE LOS NARANJOS',
    groupName: 'SUBSEDE LOS NARANJOS',
    municipality: 'GRANADA',
    address: 'Km. 12 Vía San Juan de Arama'
  },

  // 52 - NARINO
  {
    id: '52-1010-reg',
    regionalCode: 52,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL NARIÑO',
    name: 'DESPACHO REGIONAL NARIÑO',
    groupName: 'REGIONAL NARIÑO',
    municipality: 'PASTO',
    address: 'Calle 22 11 Este 05 - Vía a Oriente'
  },
  {
    id: '52-9536-cf',
    regionalCode: 52,
    centerCode: '9536',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE LOPE',
    name: 'CENTRO INTERNACIONAL DE PRODUCCIÓN LIMPIA - LOPE',
    groupName: 'REGIONAL NARIÑO',
    municipality: 'PASTO',
    address: 'Calle 22 11 Este 05 - Vía a Oriente'
  },
  {
    id: '52-9536-spe',
    regionalCode: 52,
    centerCode: '9536',
    sedeType: 'SPE',
    previousName: 'SPE',
    name: 'SERVICIO PÚBLICO DE EMPLEO PASTO',
    groupName: 'SERVICIO PÚBLICO DE EMPLEO PASTO',
    municipality: 'PASTO',
    address: 'Carrera 27 No. 19 - 54'
  },
  {
    id: '52-9534-cf',
    regionalCode: 52,
    centerCode: '9534',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL IPIALES',
    name: 'CENTRO SUR COLOMBIANO DE LOGÍSTICA INTERNACIONAL',
    groupName: 'CENTRO SUR COLOMBIANO DE LOGÍSTICA INTERNACIONAL',
    municipality: 'IPIALES',
    address: 'Cra. 7 No. 24A-48'
  },
  {
    id: '52-9535-cf',
    regionalCode: 52,
    centerCode: '9535',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE LA COSTA PACÍFICA - MADRIGAL',
    name: 'CENTRO AGROINDUSTRIAL Y PESQUERO DE LA COSTA PACÍFICA',
    groupName: 'CENTRO AGROINDUSTRIAL Y PESQUERO DE LA COSTA PACÍFICA',
    municipality: 'TUMACO',
    address: 'Calle del Comercio y Edificio Madrigal'
  },
  {
    id: '52-9535-sub-talleres',
    regionalCode: 52,
    centerCode: '9535',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE TALLERES',
    name: 'SUBSEDE TALLERES',
    groupName: 'SUBSEDE TALLERES',
    municipality: 'TUMACO',
    address: 'Avda. de los Estudiantes Sector La "Y"'
  },
  {
    id: '52-9535-sub-muelle',
    regionalCode: 52,
    centerCode: '9535',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE MUELLE',
    name: 'SUBSEDE MUELLE',
    groupName: 'SUBSEDE MUELLE',
    municipality: 'TUMACO',
    address: 'Calle del Comercio'
  },

  // 54 - NORTE DE SANTANDER
  {
    id: '54-9119-sub-gpamplona',
    regionalCode: 54,
    centerCode: '9119',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE GRUPO PAMPLONA',
    name: 'SUBSEDE GRUPO PAMPLONA',
    groupName: 'SUBSEDE GRUPO PAMPLONA',
    municipality: 'PAMPLONA',
    address: 'Terminal de Transportes'
  },
  {
    id: '54-9537-sub-gocana',
    regionalCode: 54,
    centerCode: '9537',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE GRUPO OCAÑA',
    name: 'SUBSEDE GRUPO OCAÑA',
    groupName: 'SUBSEDE GRUPO OCAÑA',
    municipality: 'OCAÑA',
    address: 'Calle 12 # 10-40 Barrio el Tamaco'
  },
  {
    id: '54-1010-reg',
    regionalCode: 54,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL NORTE DE SANTANDER',
    name: 'DESPACHO REGIONAL NORTE DE SANTANDER',
    groupName: 'REGIONAL NORTE DE SANTANDER',
    municipality: 'CÚCUTA',
    address: 'Calle 2N Av 4 y 5 Barrio Pescadero'
  },
  {
    id: '54-9119-cf',
    regionalCode: 54,
    centerCode: '9119',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO ATENCIÓN SECTOR AGROPECUARIO',
    name: 'CENTRO ATENCIÓN SECTOR AGROPECUARIO',
    groupName: 'REGIONAL NORTE DE SANTANDER',
    municipality: 'CÚCUTA',
    address: 'Calle 2N Av 4 y 5 Barrio Pescadero'
  },
  {
    id: '54-9537-cf',
    regionalCode: 54,
    centerCode: '9537',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE CÚCUTA',
    name: 'CENTRO DE LA INDUSTRIA, LA EMPRESA Y LOS SERVICIOS',
    groupName: 'REGIONAL NORTE DE SANTANDER',
    municipality: 'CÚCUTA',
    address: 'Calle 2N Av 4 y 5 Barrio Pescadero'
  },
  {
    id: '54-9537-sub-pamplona',
    regionalCode: 54,
    centerCode: '9537',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE PAMPLONA',
    name: 'SUBSEDE PAMPLONA',
    groupName: 'SUBSEDE PAMPLONA',
    municipality: 'PAMPLONA',
    address: 'Cra 5 # 4-18 Centro'
  },
  {
    id: '54-9537-sub-confecc',
    regionalCode: 54,
    centerCode: '9537',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE CENTRO DE CONFECCIONES Y MADERA',
    name: 'SUBSEDE CENTRO DE CONFECCIONES Y MADERA',
    groupName: 'SUBSEDE CENTRO DE CONFECCIONES Y MADERA',
    municipality: 'CÚCUTA',
    address: 'Calle 3 # 6-48 Barrio Comuneros'
  },
  {
    id: '54-9537-sub-calzado',
    regionalCode: 54,
    centerCode: '9537',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE CENTRO DE CALZADO',
    name: 'SUBSEDE CENTRO DE CALZADO',
    groupName: 'SUBSEDE CENTRO DE CALZADO',
    municipality: 'CÚCUTA',
    address: 'Av. 5 Calle 18 AN Zona Industrial'
  },

  // 63 - QUINDIO
  {
    id: '63-9538-cf',
    regionalCode: 63,
    centerCode: '9538',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL',
    name: 'CENTRO DE COMERCIO, INDUSTRIA Y TURISMO',
    groupName: 'CENTRO DE COMERCIO, INDUSTRIA Y TURISMO',
    municipality: 'ARMENIA',
    address: 'Carrera 18 No. 7-58'
  },
  {
    id: '63-1010-reg',
    regionalCode: 63,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL QUINDÍO',
    name: 'DESPACHO REGIONAL QUINDÍO',
    groupName: 'REGIONAL QUINDÍO',
    municipality: 'VEREDA SAN JUAN DE ARMENIA',
    address: 'Carrera 6 # 42Norte-02 Avenida Centenario'
  },
  {
    id: '63-9120-cf',
    regionalCode: 63,
    centerCode: '9120',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO AGROINDUSTRIAL',
    name: 'CENTRO AGROINDUSTRIAL',
    groupName: 'REGIONAL QUINDÍO',
    municipality: 'VEREDA SAN JUAN DE ARMENIA',
    address: 'Carrera 6 # 42Norte-02 Avenida Centenario'
  },
  {
    id: '63-9231-cf',
    regionalCode: 63,
    centerCode: '9231',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO TERRITORIAL DE DESARROLLO',
    name: 'CENTRO PARA EL DESARROLLO TECNOLÓGICO DE LA CONSTRUCCIÓN',
    groupName: 'REGIONAL QUINDÍO',
    municipality: 'VEREDA SAN JUAN DE ARMENIA',
    address: 'Carrera 6 # 42Norte-02 Avenida Centenario'
  },
  {
    id: '63-9538-spe',
    regionalCode: 63,
    centerCode: '9538',
    sedeType: 'SPE',
    previousName: 'SPE',
    name: 'SERVICIO PÚBLICO DE EMPLEO QUINDÍO',
    groupName: 'REGIONAL QUINDÍO',
    municipality: 'VEREDA SAN JUAN DE ARMENIA',
    address: 'Carrera 6 # 42Norte-02 Avenida Centenario'
  },

  // 66 - RISARALDA
  {
    id: '66-1010-reg',
    regionalCode: 66,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL RISARALDA',
    name: 'DESPACHO REGIONAL RISARALDA',
    groupName: 'REGIONAL RISARALDA',
    municipality: 'PEREIRA',
    address: 'Cra 8a. No. 26-69'
  },
  {
    id: '66-9121-cf',
    regionalCode: 66,
    centerCode: '9121',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO ATENCIÓN SECTOR AGROPECUARIO',
    name: 'CENTRO ATENCIÓN SECTOR AGROPECUARIO',
    groupName: 'REGIONAL RISARALDA',
    municipality: 'PEREIRA',
    address: 'Cra 8a. No. 26-69'
  },
  {
    id: '66-9308-cf',
    regionalCode: 66,
    centerCode: '9308',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE COMERCIO Y SERVICIOS',
    name: 'CENTRO DE COMERCIO Y SERVICIOS',
    groupName: 'REGIONAL RISARALDA',
    municipality: 'PEREIRA',
    address: 'Cra 8a. No. 26-69'
  },
  {
    id: '66-9121-sub-pereira',
    regionalCode: 66,
    centerCode: '9121',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE CENTRO DE PEREIRA',
    name: 'SUBSEDE CENTRO DE PEREIRA',
    groupName: 'SUBSEDE CENTRO DE PEREIRA',
    municipality: 'PEREIRA',
    address: 'Calle 20 No. 5-21 Piso 2'
  },
  {
    id: '66-1066-sub-tp',
    regionalCode: 66,
    centerCode: '1066',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE TECNOPARQUE EDIFICIO RENTAS',
    name: 'SUBSEDE TECNOPARQUE EDIFICIO RENTAS',
    groupName: 'SUBSEDE TECNOPARQUE EDIFICIO RENTAS',
    municipality: 'PEREIRA',
    address: 'Cra 10 No 17-15 Edificio de Rentas Departamentales'
  },
  {
    id: '66-9223-cf',
    regionalCode: 66,
    centerCode: '9223',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO INDUSTRIAL, INSTRUMENTACIÓN Y CONTROL DE PROCESOS',
    name: 'CENTRO DE DISEÑO E INNOVACIÓN TECNOLÓGICA INDUSTRIAL',
    groupName: 'CENTRO DE DISEÑO E INNOVACIÓN TECNOLÓGICA INDUSTRIAL',
    municipality: 'DOSQUEBRADAS',
    address: 'Transv 7 Calle 26 Barrio Santa Isabel Dosquebradas'
  },

  // 68 - SANTANDER
  {
    id: '68-1010-reg',
    regionalCode: 68,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL SANTANDER',
    name: 'DESPACHO REGIONAL SANTANDER',
    groupName: 'REGIONAL SANTANDER',
    municipality: 'BUCARAMANGA',
    address: 'Carrera 27 No. 15-07 Barrio San Alonso - Bucaramanga'
  },
  {
    id: '68-9309-cf',
    regionalCode: 68,
    centerCode: '9309',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO COMERCIO Y SERVICIOS',
    name: 'CENTRO DE SERVICIOS EMPRESARIALES Y TURÍSTICOS',
    groupName: 'REGIONAL SANTANDER',
    municipality: 'BUCARAMANGA',
    address: 'Carrera 27 No. 15-07 Barrio San Alonso - Bucaramanga'
  },
  {
    id: '68-9224-sub-neomundo',
    regionalCode: 68,
    centerCode: '9224',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE TECNOPARQUE EN NEOMUNDO',
    name: 'SUBSEDE TECNOPARQUE EN NEOMUNDO',
    groupName: 'SUBSEDE TECNOPARQUE EN NEOMUNDO',
    municipality: 'BUCARAMANGA',
    address: 'Calle 89 Transversal Oriental Metropolitana - 69'
  },
  {
    id: '68-9122-cf',
    regionalCode: 68,
    centerCode: '9122',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO AGROINDUSTRIAL GUATIGUARÁ',
    name: 'CENTRO ATENCIÓN SECTOR AGROPECUARIO',
    groupName: 'CENTRO ATENCIÓN SECTOR AGROPECUARIO',
    municipality: 'PIEDECUESTA',
    address: 'Km. 2 vía Palogordo - Vereda Guatiguará Piedecuesta'
  },
  {
    id: '68-9122-sub-aguas',
    regionalCode: 68,
    centerCode: '9122',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE AGUASCALIENTES',
    name: 'SUBSEDE AGUASCALIENTES',
    groupName: 'SUBSEDE AGUASCALIENTES',
    municipality: 'PLAYÓN',
    address: 'Km 49 Vía al Mar - Municipio del Playón'
  },
  {
    id: '68-9224-cf',
    regionalCode: 68,
    centerCode: '9224',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO INDUSTRIAL DE GIRÓN',
    name: 'CENTRO INDUSTRIAL DE MANTENIMIENTO INTEGRAL',
    groupName: 'CENTRO INDUSTRIAL DE MANTENIMIENTO INTEGRAL',
    municipality: 'GIRÓN',
    address: 'Vía Palenque - Rincón de Girón - Zona Industrial de Girón'
  },
  {
    id: '68-9225-cf',
    regionalCode: 68,
    centerCode: '9225',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO INDUSTRIAL DE FLORIDABLANCA',
    name: 'CENTRO INDUSTRIAL DEL DISEÑO Y LA MANUFACTURA',
    groupName: 'CENTRO INDUSTRIAL DEL DISEÑO Y LA MANUFACTURA',
    municipality: 'FLORIDABLANCA',
    address: 'Autopista Floridablanca No. 50-33'
  },
  {
    id: '68-9540-cf',
    regionalCode: 68,
    centerCode: '9540',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL BARRANCABERMEJA',
    name: 'CENTRO INDUSTRIAL Y DEL DESARROLLO TECNOLÓGICO',
    groupName: 'CENTRO INDUSTRIAL Y DEL DESARROLLO TECNOLÓGICO',
    municipality: 'BARRANCABERMEJA',
    address: 'Carrera 28 No. 56-10 Barrio Galán - Barrancabermeja'
  },
  {
    id: '68-9541-cf',
    regionalCode: 68,
    centerCode: '9541',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE LAS PROVINCIAS DE GUANENTÁ Y COMUNERA',
    name: 'CENTRO AGROTURÍSTICO',
    groupName: 'CENTRO AGROTURÍSTICO',
    municipality: 'SAN GIL',
    address: 'Calle 22 No. 9-82 San Gil'
  },
  {
    id: '68-9541-sub-socorro',
    regionalCode: 68,
    centerCode: '9541',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE SOCORRO',
    name: 'SUBSEDE SOCORRO',
    groupName: 'SUBSEDE SOCORRO',
    municipality: 'SOCORRO',
    address: 'Cl 16 entre carreras 14 y 15'
  },
  {
    id: '68-9545-cf',
    regionalCode: 68,
    centerCode: '9545',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL GARCÍA ROVIRA',
    name: 'CENTRO AGROEMPRESARIAL Y TURÍSTICO DE LOS ANDES',
    groupName: 'CENTRO AGROEMPRESARIAL Y TURÍSTICO DE LOS ANDES',
    municipality: 'MÁLAGA',
    address: 'Carrera 11 No. 13-13 Barrio Ricaurte - Málaga'
  },
  {
    id: '68-9545-sub-granja',
    regionalCode: 68,
    centerCode: '9545',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE GRANJA LOS ANDES',
    name: 'SUBSEDE GRANJA LOS ANDES',
    groupName: 'SUBSEDE GRANJA LOS ANDES',
    municipality: 'MÁLAGA',
    address: 'Finca Ventaquemada vereda Calichal'
  },
  {
    id: '68-9546-cf',
    regionalCode: 68,
    centerCode: '9546',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE VÉLEZ',
    name: 'CENTRO DE GESTIÓN AGROEMPRESARIAL DEL ORIENTE',
    groupName: 'CENTRO DE GESTIÓN AGROEMPRESARIAL DEL ORIENTE',
    municipality: 'VÉLEZ',
    address: 'Calle 8 No. 2 este par avenida las cuadras antiguo Idema - Vélez'
  },

  // 70 - SUCRE
  {
    id: '70-1010-reg',
    regionalCode: 70,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL SUCRE',
    name: 'DESPACHO REGIONAL SUCRE',
    groupName: 'REGIONAL SUCRE',
    municipality: 'SINCELEJO',
    address: 'Calle 25 b Nro. 31-260'
  },
  {
    id: '70-9542-cf',
    regionalCode: 70,
    centerCode: '9542',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE ATENCIÓN INTEGRAL MULTISECTORIAL DE SINCELEJO',
    name: 'CENTRO DE LA INNOVACIÓN, LA TECNOLOGÍA Y LOS SERVICIOS',
    groupName: 'REGIONAL SUCRE',
    municipality: 'SINCELEJO',
    address: 'Calle 25 b Nro. 31-260'
  },
  {
    id: '70-9542-sub-tolu',
    regionalCode: 70,
    centerCode: '9542',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE ESCUELA GASTRONÓMICA',
    name: 'SUBSEDE ESCUELA GASTRONÓMICA',
    groupName: 'SUBSEDE ESCUELA GASTRONÓMICA',
    municipality: 'TOLÚ',
    address: 'Ave. 1ra Calle 20 Esquina'
  },
  {
    id: '70-9542-sub-cdv',
    regionalCode: 70,
    centerCode: '9542',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE CDV',
    name: 'SUBSEDE CDV',
    groupName: 'SUBSEDE CDV',
    municipality: 'SINCELEJO',
    address: 'Barrio Las Américas'
  },
  {
    id: '70-9542-sub-corozal',
    regionalCode: 70,
    centerCode: '9542',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE COROZAL',
    name: 'SUBSEDE COROZAL',
    groupName: 'SUBSEDE COROZAL',
    municipality: 'COROZAL',
    address: 'Cra 26 Nro 26-11 Barrio San José'
  },
  {
    id: '70-9542-sub-sampues',
    regionalCode: 70,
    centerCode: '9542',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE SAMPUÉS',
    name: 'SUBSEDE SAMPUÉS',
    groupName: 'SUBSEDE SAMPUÉS',
    municipality: 'SAMPUÉS',
    address: 'Barrio 12 de Octubre Colegio Santa Teresa'
  },

  // 73 - TOLIMA
  {
    id: '73-1010-reg',
    regionalCode: 73,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL TOLIMA',
    name: 'DESPACHO REGIONAL TOLIMA',
    groupName: 'REGIONAL TOLIMA',
    municipality: 'IBAGUÉ',
    address: 'Cra. 4 Estadio Calle 44 Avenida Ferrocarril'
  },
  {
    id: '73-9226-cf',
    regionalCode: 73,
    centerCode: '9226',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE INDUSTRIA Y CONSTRUCCIÓN',
    name: 'CENTRO DE INDUSTRIA Y CONSTRUCCIÓN',
    groupName: 'REGIONAL TOLIMA',
    municipality: 'IBAGUÉ',
    address: 'Cra. 4 Estadio Calle 44 Avenida Ferrocarril'
  },
  {
    id: '73-9310-cf',
    regionalCode: 73,
    centerCode: '9310',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE COMERCIO Y SERVICIOS',
    name: 'CENTRO DE COMERCIO Y SERVICIOS',
    groupName: 'REGIONAL TOLIMA',
    municipality: 'IBAGUÉ',
    address: 'Cra. 4 Estadio Calle 44 Avenida Ferrocarril'
  },
  {
    id: '73-9310-sub-melgar',
    regionalCode: 73,
    centerCode: '9310',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE ESCUELA GASTRONÓMICA',
    name: 'SUBSEDE ESCUELA GASTRONÓMICA',
    groupName: 'SUBSEDE ESCUELA GASTRONÓMICA',
    municipality: 'MELGAR',
    address: 'Kilómetro 3 vía Melgar - Carmen de Apicalá, Sector Valle de los Lanceros'
  },
  {
    id: '73-9123-cf',
    regionalCode: 73,
    centerCode: '9123',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO AGROPECUARIO',
    name: 'CENTRO AGROPECUARIO LA GRANJA',
    groupName: 'CENTRO AGROPECUARIO LA GRANJA',
    municipality: 'ESPINAL',
    address: 'Kilómetro 4 Vía Panamericana Espinal - Ibagué'
  },
  {
    id: '73-9123-sub-poscosecha',
    regionalCode: 73,
    centerCode: '9123',
    sedeType: 'Subsede',
    previousName: 'ESCUELA POSCOSECHA, FRUTAS Y HORTALIZAS',
    name: 'ESCUELA POSCOSECHA, FRUTAS Y HORTALIZAS',
    groupName: 'ESCUELA POSCOSECHA, FRUTAS Y HORTALIZAS',
    municipality: 'ESPINAL',
    address: 'Kilómetro 4 Vía Panamericana Espinal - Ibagué'
  },

  // 76 - VALLE
  {
    id: '76-1010-reg',
    regionalCode: 76,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL VALLE',
    name: 'DESPACHO REGIONAL VALLE',
    groupName: 'COMPLEJO SALOMIA',
    municipality: 'CALI',
    address: 'Cl 52 2BIS-15'
  },
  {
    id: '76-9227-cf',
    regionalCode: 76,
    centerCode: '9227',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE ELECTRICIDAD Y AUTOMATIZACIÓN INDUSTRIAL',
    name: 'CENTRO DE ELECTRICIDAD Y AUTOMATIZACIÓN INDUSTRIAL - CEAI',
    groupName: 'COMPLEJO SALOMIA',
    municipality: 'CALI',
    address: 'Cl 52 2BIS-15'
  },
  {
    id: '76-9229-cf',
    regionalCode: 76,
    centerCode: '9229',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO INDUSTRIAL',
    name: 'CENTRO DE DISEÑO TECNOLÓGICO INDUSTRIAL',
    groupName: 'COMPLEJO SALOMIA',
    municipality: 'CALI',
    address: 'Cl 52 2BIS-15'
  },
  {
    id: '76-9230-cf',
    regionalCode: 76,
    centerCode: '9230',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO NACIONAL DE ASISTENCIA TÉCNICA A LA INDUSTRIA',
    name: 'CENTRO NACIONAL DE ASISTENCIA TÉCNICA A LA INDUSTRIA - ASTIN',
    groupName: 'COMPLEJO SALOMIA',
    municipality: 'CALI',
    address: 'Cl 52 2BIS-15'
  },
  {
    id: '76-9311-cf',
    regionalCode: 76,
    centerCode: '9311',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE COMERCIO Y SERVICIOS',
    name: 'CENTRO DE GESTIÓN TECNOLÓGICA DE SERVICIOS',
    groupName: 'COMPLEJO SALOMIA',
    municipality: 'CALI',
    address: 'Cl 52 2BIS-15'
  },
  {
    id: '76-9229-spe',
    regionalCode: 76,
    centerCode: '9229',
    sedeType: 'SPE',
    previousName: 'SPE',
    name: 'SERVICIO PÚBLICO DE EMPLEO CALI',
    groupName: 'SERVICIO PÚBLICO DE EMPLEO CALI',
    municipality: 'CALI',
    address: 'Cl 23 Norte # 2N-38'
  },
  {
    id: '76-9124-cf',
    regionalCode: 76,
    centerCode: '9124',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO AGROPECUARIO DE BUGA',
    name: 'CENTRO AGROPECUARIO DE BUGA',
    groupName: 'CENTRO AGROPECUARIO DE BUGA',
    municipality: 'BUGA',
    address: 'Carretera central, variante Buga - Tuluá'
  },
  {
    id: '76-9126-cf',
    regionalCode: 76,
    centerCode: '9126',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO NÁUTICO PESQUERO DE BUENAVENTURA',
    name: 'CENTRO NÁUTICO PESQUERO DE BUENAVENTURA',
    groupName: 'CENTRO NÁUTICO PESQUERO DE BUENAVENTURA',
    municipality: 'BUENAVENTURA',
    address: 'Avenida Simón Bolívar Km 5'
  },
  {
    id: '76-9228-cf',
    regionalCode: 76,
    centerCode: '9228',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO DE LA CONSTRUCCIÓN',
    name: 'CENTRO DE LA CONSTRUCCIÓN',
    groupName: 'CENTRO DE LA CONSTRUCCIÓN',
    municipality: 'CALI',
    address: 'Cl 34 17B-23'
  },
  {
    id: '76-9543-cf',
    regionalCode: 76,
    centerCode: '9543',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE CARTAGO',
    name: 'CENTRO DE TECNOLOGÍAS AGROINDUSTRIALES',
    groupName: 'CENTRO DE TECNOLOGÍAS AGROINDUSTRIALES',
    municipality: 'CARTAGO',
    address: 'Cr 9 12-141'
  },
  {
    id: '76-9544-cf',
    regionalCode: 76,
    centerCode: '9544',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE PALMIRA',
    name: 'CENTRO DE BIOTECNOLOGÍA INDUSTRIAL',
    groupName: 'CENTRO DE BIOTECNOLOGÍA INDUSTRIAL',
    municipality: 'PALMIRA',
    address: 'Cr 30 40-25'
  },
  {
    id: '76-9125-cf',
    regionalCode: 76,
    centerCode: '9125',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO LATINOAMERICANO DE ESPECIES MENORES',
    name: 'CENTRO LATINOAMERICANO DE ESPECIES MENORES',
    groupName: 'CENTRO LATINOAMERICANO DE ESPECIES MENORES',
    municipality: 'TULUÁ',
    address: 'Carretera Central Tuluá - Buga - Km 2',
    note: 'En el PDF original figura con error tipográfico ("ESERVICIO PUBLICO DE EMPLEOCIES MENORES").'
  },
  {
    id: '76-9125-spe',
    regionalCode: 76,
    centerCode: '9125',
    sedeType: 'SPE',
    previousName: 'SPE',
    name: 'SERVICIO PÚBLICO DE EMPLEO TULUÁ',
    groupName: 'SERVICIO PÚBLICO DE EMPLEO TULUÁ',
    municipality: 'TULUÁ',
    address: 'Cr 26 29-55'
  },

  // 81 - ARAUCA
  {
    id: '81-1010-reg',
    regionalCode: 81,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL ARAUCA',
    name: 'DESPACHO REGIONAL ARAUCA',
    groupName: 'REGIONAL ARAUCA',
    municipality: 'ARAUCA',
    address: 'Carrera 20 No. 28 - 163'
  },
  {
    id: '81-9530-cf',
    regionalCode: 81,
    centerCode: '9530',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE ARAUCA',
    name: 'CENTRO DE GESTIÓN Y DESARROLLO AGROINDUSTRIAL DE ARAUCA',
    groupName: 'REGIONAL ARAUCA',
    municipality: 'ARAUCA',
    address: 'Carrera 20 No. 28 - 163'
  },
  {
    id: '81-9530-sub-tame',
    regionalCode: 81,
    centerCode: '9530',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE TAME',
    name: 'SUBSEDE TAME',
    groupName: 'SUBSEDE TAME',
    municipality: 'TAME',
    address: 'Km 2 Vía a Bogotá'
  },
  {
    id: '81-9530-sub-saravena',
    regionalCode: 81,
    centerCode: '9530',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE SARAVENA',
    name: 'SUBSEDE SARAVENA',
    groupName: 'SUBSEDE SARAVENA',
    municipality: 'SARAVENA',
    address: 'Carrera 16 A 28-11'
  },

  // 85 - CASANARE
  {
    id: '85-1010-reg',
    regionalCode: 85,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL CASANARE',
    name: 'DESPACHO REGIONAL CASANARE',
    groupName: 'REGIONAL CASANARE',
    municipality: 'YOPAL',
    address: 'Cra. 19 No. 36-68'
  },
  {
    id: '85-9519-cf',
    regionalCode: 85,
    centerCode: '9519',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE YOPAL',
    name: 'CENTRO AGROINDUSTRIAL Y FORTALECIMIENTO EMPRESARIAL DE CASANARE',
    groupName: 'REGIONAL CASANARE',
    municipality: 'YOPAL',
    address: 'Cra. 19 No. 36-68'
  },

  // 86 - PUTUMAYO
  {
    id: '86-1010-reg',
    regionalCode: 86,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL PUTUMAYO',
    name: 'DESPACHO REGIONAL PUTUMAYO',
    groupName: 'REGIONAL PUTUMAYO',
    municipality: 'PUERTO ASÍS',
    address: 'Cra. 23 # 16a-06 B/20 de Julio Puerto Asís Putumayo'
  },
  {
    id: '86-9518-cf',
    regionalCode: 86,
    centerCode: '9518',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE PUERTO ASÍS',
    name: 'CENTRO AGROFORESTAL Y ACUÍCOLA ARAPAIMA',
    groupName: 'REGIONAL PUTUMAYO',
    municipality: 'PUERTO ASÍS',
    address: 'Cra. 23 # 16a-06 B/20 de Julio Puerto Asís Putumayo'
  },
  {
    id: '86-9518-sub-mocoa',
    regionalCode: 86,
    centerCode: '9518',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE MOCOA',
    name: 'SUBSEDE MOCOA',
    groupName: 'SUBSEDE MOCOA',
    municipality: 'MOCOA',
    address: 'B/San Agustín'
  },

  // 88 - SAN ANDRES
  {
    id: '88-1010-reg',
    regionalCode: 88,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL SAN ANDRÉS',
    name: 'DESPACHO REGIONAL SAN ANDRÉS',
    groupName: 'REGIONAL SAN ANDRÉS',
    municipality: 'SAN ANDRÉS',
    address: 'Avenida Francisco Newball'
  },
  {
    id: '88-9539-cf',
    regionalCode: 88,
    centerCode: '9539',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE SAN ANDRÉS Y DEL CARIBE',
    name: 'CENTRO DE FORMACIÓN TURÍSTICA, GENTE DE MAR Y DE SERVICIOS',
    groupName: 'REGIONAL SAN ANDRÉS',
    municipality: 'SAN ANDRÉS',
    address: 'Avenida Francisco Newball'
  },
  {
    id: '88-9539-sub-prov',
    regionalCode: 88,
    centerCode: '9539',
    sedeType: 'Subsede',
    previousName: 'SUBSEDE PROVIDENCIA',
    name: 'SUBSEDE PROVIDENCIA',
    groupName: 'SUBSEDE PROVIDENCIA',
    municipality: 'PROVIDENCIA',
    address: 'Lado Escuela Santa Teresita Old Town'
  },

  // 91 - AMAZONAS
  {
    id: '91-1010-reg',
    regionalCode: 91,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL AMAZONAS',
    name: 'DESPACHO REGIONAL AMAZONAS',
    groupName: 'REGIONAL AMAZONAS',
    municipality: 'LETICIA',
    address: 'Calle 12 No 10 - 60'
  },
  {
    id: '91-9517-cf',
    regionalCode: 91,
    centerCode: '9517',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE LETICIA',
    name: 'CENTRO PARA LA BIODIVERSIDAD Y EL TURISMO DEL AMAZONAS',
    groupName: 'REGIONAL AMAZONAS',
    municipality: 'LETICIA',
    address: 'Calle 12 No 10 - 60'
  },

  // 94 - GUAINIA
  {
    id: '94-1010-reg',
    regionalCode: 94,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL GUAINÍA',
    name: 'DESPACHO REGIONAL GUAINÍA',
    groupName: 'REGIONAL GUAINÍA',
    municipality: 'PUERTO INÍRIDA',
    address: 'Transversal 6 Nº 29a-55, vía al Coco'
  },
  {
    id: '94-9547-cf',
    regionalCode: 94,
    centerCode: '9547',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE GUAINÍA',
    name: 'CENTRO AMBIENTAL Y ECOTURÍSTICO DEL NORORIENTE AMAZÓNICO',
    groupName: 'REGIONAL GUAINÍA',
    municipality: 'PUERTO INÍRIDA',
    address: 'Transversal 6 Nº 29a-55, vía al Coco'
  },

  // 95 - GUAVIARE
  {
    id: '95-1010-reg',
    regionalCode: 95,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL GUAVIARE',
    name: 'DESPACHO REGIONAL GUAVIARE',
    groupName: 'REGIONAL GUAVIARE',
    municipality: 'SAN JOSÉ DEL GUAVIARE',
    address: 'Carrera 24 # 7 - 10 Centro'
  },
  {
    id: '95-9533-cf',
    regionalCode: 95,
    centerCode: '9533',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL GUAVIARE',
    name: 'CENTRO DE DESARROLLO AGROINDUSTRIAL, TURÍSTICO Y TECNOLÓGICO DEL GUAVIARE',
    groupName: 'REGIONAL GUAVIARE',
    municipality: 'SAN JOSÉ DEL GUAVIARE',
    address: 'Carrera 24 # 7 - 10 Centro'
  },

  // 97 - VAUPES
  {
    id: '97-1010-reg',
    regionalCode: 97,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL VAUPÉS',
    name: 'DESPACHO REGIONAL VAUPÉS',
    groupName: 'REGIONAL VAUPÉS',
    municipality: 'MITÚ',
    address: 'Avenida 15 No 6 - 176'
  },
  {
    id: '97-9548-cf',
    regionalCode: 97,
    centerCode: '9548',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DE VAUPÉS',
    name: 'CENTRO AGROPECUARIO Y DE SERVICIOS AMBIENTALES JIRI-JIRIMO',
    groupName: 'REGIONAL VAUPÉS',
    municipality: 'MITÚ',
    address: 'Avenida 15 No 6 - 176'
  },

  // 99 - VICHADA
  {
    id: '99-1010-reg',
    regionalCode: 99,
    centerCode: '1010',
    sedeType: 'Regional',
    previousName: 'REGIONAL VICHADA',
    name: 'DESPACHO REGIONAL VICHADA',
    groupName: 'REGIONAL VICHADA',
    municipality: 'PUERTO CARREÑO',
    address: '(Sede Nueva) Carrera 10 No 15 - 131 Barrio Tamarindo'
  },
  {
    id: '99-9531-cf',
    regionalCode: 99,
    centerCode: '9531',
    sedeType: 'Centro de Formación',
    previousName: 'CENTRO MULTISECTORIAL DEL VICHADA',
    name: 'CENTRO DE PRODUCCIÓN Y TRANSFORMACIÓN AGROINDUSTRIAL DE LA ORINOQUÍA',
    groupName: 'REGIONAL VICHADA',
    municipality: 'PUERTO CARREÑO',
    address: '(Sede Nueva) Carrera 10 No 15 - 131 Barrio Tamarindo'
  }
];
