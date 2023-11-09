using System;

namespace CalculadoraAritmetica //EQUIPO #4 ALVIN ROSALES - U20230560, STEVEN MOLINA - U202231258
                                //ANA MEJIA - U20230815, JORGE LARA - U20230258.
{
    internal class Program
    {
        static void Main(string[] args)
        {
            int opcion;

            do
            {
                Console.WriteLine("-------------------------------------------");
                Console.WriteLine("Calculadora Cientifica");
                Console.WriteLine("Seleccione la  opcion que desea realizar (1-5):");
                Console.WriteLine("1. Suma");
                Console.WriteLine("2. Resta");
                Console.WriteLine("3. Multiplicación");
                Console.WriteLine("4. División");
                Console.WriteLine("5. Salir");
                Console.WriteLine("--------------------------------------------");

                if (int.TryParse(Console.ReadLine(), out opcion))
                {

                    switch (opcion)
                    {
                        case 1:
                            RealizarSuma();
                            break;
                        case 2:
                            RealizarResta();
                            break;
                        case 3:

                            break;
                        case 4:

                            break;
                        case 5:
                            Console.WriteLine("Saliendo del programa, regresa pronto!!!!!");
                            break;
                        default:
                            Console.ForegroundColor = ConsoleColor.Red;
                            Console.WriteLine("Opción no válida.");
                            Console.ResetColor();
                            break;
                    }
                }
                else
                {
                    Console.WriteLine("\n Entrada no valida ingrese un numero valido ");
                }
            } while (opcion != 5);
        }

        static void RealizarSuma()
        {
            Console.ForegroundColor = ConsoleColor.Blue;
            Console.Write("Ingrese el primer número: ");
            Console.ResetColor();

            double num1 = Convert.ToDouble(Console.ReadLine());

            Console.Write("Ingrese el segundo número: ");
            double num2 = Convert.ToDouble(Console.ReadLine());

            double resultado = num1 + num2;

            Console.WriteLine($"Resultado: {num1} + {num2} = {resultado}");
        }

        static void RealizarResta()
        {
            Console.WriteLine("Ingrese el primer numero: ");
            double num1 = Convert.ToDouble(Console.ReadLine());

            Console.WriteLine("Ingrese el segundo numero: ");
            double num2 = Convert.ToDouble(Console.ReadLine());

            double resultado = num1 - num2;

            Console.WriteLine($"Resultado: {num1} - {num2} = {resultado}");

        }

    }
}