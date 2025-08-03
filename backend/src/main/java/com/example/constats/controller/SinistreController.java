import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sinistres")
public class SinistreController {

    @Autowired
    private SinistreService sinistreService;

    @GetMapping
    public List<Sinistre> getAllSinistres() {
        return sinistreService.getAllSinistres();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Sinistre> getSinistreById(@PathVariable Long id) {
        Sinistre sinistre = sinistreService.getSinistreById(id);
        return sinistre != null ? ResponseEntity.ok(sinistre) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public Sinistre createSinistre(@RequestBody Sinistre sinistre) {
        return sinistreService.createSinistre(sinistre);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Sinistre> updateSinistre(@PathVariable Long id, @RequestBody Sinistre sinistre) {
        Sinistre updatedSinistre = sinistreService.updateSinistre(id, sinistre);
        return updatedSinistre != null ? ResponseEntity.ok(updatedSinistre) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSinistre(@PathVariable Long id) {
        return sinistreService.deleteSinistre(id) ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}