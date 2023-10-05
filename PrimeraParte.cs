using System;

namespace MyApp// Note: actual namespace depends on the project name.
{
    internal class Program
    {
        static void Main(string[] args)
        {
            int opciones;

            do
            {

                Console.WriteLine("********************* CALCULADORA CIENTIFICA **************************:");
                Console.WriteLine("------------------------------------------------------------------------");
                Console.WriteLine("1. Programa que realice una Suma\n");
                Console.WriteLine("2. Programa que realice una Resta\n");
                Console.WriteLine("3. Programa que realice una Multiplicacion\n");
                Console.WriteLine("4. Programa que realice una Division\n");
                Console.WriteLine("5. Salir\n");
                Console.Write("Seleccione una opcion (1-5): ");
                Console.WriteLine("***********************************************************************");


            } while(opciones != 5);
        }
    }
}
