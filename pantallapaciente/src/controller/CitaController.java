@RestController
@RequestMapping("/api/citas")
@CrossOrigin(origins = "http://localhost:3000")
public class CitaController {

    @GetMapping("/paciente/{id}")
    public ResponseEntity<String> obtenerCitasPaciente(@PathVariable Long id) {
        return ResponseEntity.ok("Listado de citas del paciente");
    }
} 