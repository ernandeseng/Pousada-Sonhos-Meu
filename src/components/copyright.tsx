export default function Copyright() {
    return (
      <div className="bg-dark-text text-white">
        <div className="container mx-auto px-4 py-4 md:px-6">
          <p className="text-center text-sm text-gray-400">
            © {new Date().getFullYear()} Pousada Sonhos Meu. Todos os direitos reservados.
          </p>
        </div>
      </div>
    );
  }
  