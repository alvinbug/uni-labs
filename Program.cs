using System;

namespace Lab2
{
    internal class Program
    {
        static void Main(string[] args)
        {

            int opc; //DECLARACION DE LA VARIABLE opc PARA ALMACENAR LA OPCION DEL MENU.

            do
            {
                Console.WriteLine("\n\nMenu : "); //MUESTRA EL Menu EN LA CONSOLA.
                Console.WriteLine("1. Calcular salario");
                Console.WriteLine("2. Calcular area rectangulo");
                Console.WriteLine("3. Tabla de multiplicar");
                Console.WriteLine("4. Salir");
                Console.WriteLine("Seleccione una opcion (1-4): ");

                if (int.TryParse(Console.ReadLine(), out opc)) //LEE LA OPCION SELECCIONADA POR EL USUARIO Y LA ALMACENA EN opc.
                {
                    switch (opc) //INICIA UN BLOQUE DE switch PARA MEJORAR LA OPCION SELECCIONADA
                    {
                        case 1:

                            CalcSalario(); // LLAMA A LA FUNCION CalcularSalario CUANDO SE SELECCIONA LA OPCION 1.


                            break;
                        case 2:

                            CalcAreaRect(); // LLAMA A LA FUNCION CalcAreaRect CUANDO SE SELECCIONA LA OPCION 2.


                            break;
                        case 3:

                            MosTablaMulti(); // LLAMA A LA FUNCION MosTablaMulti CUANDO SE SELECCIONA LA OPCION 3.


                            break;
                        case 4:

                            Console.WriteLine("\nSaliendo, vuelve pronto!!!!!!"); // MOSTRAR UN MENSAJE DE SALIDA 
                            break;
                        default:
                            Console.WriteLine("Opcion no valida, porfavor, seleccione una opcion valida (1-4)"); // MOSTRAR UN MENSAJE DE ERROR SI SE INGRESA UNA OPCION NO VALIDA
                            break;
                    }
                }

            } while (opc != 4); //CONTINUA MOSTRANDO EL MENU HASTA QUE EL USUARIO SELECCIONE UNA OPCION VALIDA DEL 1 AL 4.
        }//FIN DEL MAIN

        static void CalcSalario()
        {
            Console.WriteLine("Horas trabajadas: "); // SOLICITA AL USUARIO QUE INGRESE LAS HORAS TRABAJADAS
            double horas = double.Parse(Console.ReadLine()); // LEE LAS HORAS INGRESADAS Y LAS ALMACENA EN LA VARIABLE HORAS

            Console.Write("Precio por hora: "); // SOLICITA AL USUARIO QUE INGRESE EL PRECIO POR HORA
            double precio = double.Parse(Console.ReadLine()); // LEE EL PRECIO INGRESADO Y LO ALMACENA EN LA VARIABLE PRECIO

            double bruto = CalcularBruto(horas, precio); //LLAMA A LA FUNCION CalcularBruto PARA CALCULAR EL SOLIRIO BRUTO
            double desc = CalcularDescuentos(bruto); // LLAMA A LA FUNCION CalcularDescuentos PARA CALCULAR LOS DESCUENTOS

            Console.WriteLine("Salario bruto: $" + bruto); //MUESTRA EL SALARIO BRUTO CALCULADO
            Console.WriteLine("Descuentos: $" + desc); // MUESTRA LOS desc CALCULADOS
            Console.WriteLine("Salario neto: $" + (bruto - desc)); // MUESTRA EL SALARIO NETO DESPUES DE LOS DESCUENTOS

        }

        static double CalcularBruto(double horas, double precio)
        {
            return horas * precio; // CALCULA EL SALARIO BRUTO MULTIPLICANDO LAS HORAS POR PRECIO POR HORA
        }

        static double CalcularDescuentos(double bruto)
        {
            double isss = bruto * 0.03;
            if (isss > 1000)
            {
                isss = 1000;
            }

            double isr = 0;
            if (bruto > 500)
            {
                isr = bruto * 0.1;
            }

            double afp = bruto * 0.0625;

            return isss + isr + afp;
        }// FIN CALCULAR SALARIO

        static void CalcAreaRect()
        {
            Console.WriteLine("Base del rectangulo: "); // SOLICITA AL USUARIO QUE INGRESE LA BASE DEL RECTANGULO
            double baseR = double.Parse(Console.ReadLine()); // LEE LA BASE INGRESADA Y LA ALMACENA EN LA VARIABLE baseR

            Console.WriteLine("Altura del rectangulo: "); // SOLICITO AL USUARIO QUE INGRESE LA ALTURA DEL RECTANGULO
            double altura = double.Parse(Console.ReadLine()); // LEE LA altura INGRESADA Y LA ALMACENA EN LA VARIABLE ALTURA

            double area = baseR * altura; // CALCULA EL AREA DEL RECTANGULO MULTIPLICANOD LA BASE POR ALTURA

            Console.WriteLine("Area del rectangulo: " + area); // MUESTRO EL AREA CALCULADA
        } // FIN DE CALCULAR AREA 

        static void MosTablaMulti()
        {
            Console.WriteLine("Numero para la tabla de multiplicar: "); //SOLICITO AL USUARIO QUE INGRESE UN NUMERO PARA MOSTRAR SU TABLA DE MULTIPLICAR
            int? numero = int.Parse(Console.ReadLine()); // LEE EL NUMERO INGRESADO Y LO ALMACENA EN LA VARIABLE NUMERO 

            for (int i = 1; i <= 10; i++) // INICIA UN BUCLE FOR PARA IMPRIMIR LA TABLA DE MULTIPLICAR DEL NUMERO
            {
                Console.WriteLine($"{numero} x {i} = {numero * i}"); // MUESTRA LA TABLA DE MULTIPLICACION Y EL RESULTADO.
            }
        } // FIN DE MOSTRAR TABLA DE MULTIPLICAR
    }
}


// AUTOEVALUACION 10 / 10 ALVIN ROSALES - U20230560
