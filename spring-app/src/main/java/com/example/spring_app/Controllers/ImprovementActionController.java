package com.example.spring_app.Controllers;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.spring_app.Entities.Category_Dir.Category;
import com.example.spring_app.Entities.Category_Dir.CategoryRepository;
import com.example.spring_app.Entities.Client_Dir.Client;
import com.example.spring_app.Entities.Client_Dir.ClientRepository;
import com.example.spring_app.Entities.ImprovmentAction.ImprovementAction;
import com.example.spring_app.Entities.ImprovmentAction.ImprovementActionRepository;
import com.example.spring_app.Entities.Point_Dir.Point;
import com.example.spring_app.Entities.Point_Dir.PointRepository;

@RestController
@RequestMapping("/api/improvement")
public class ImprovementActionController {

    private final ImprovementActionRepository improvementActionRepository;
    private final ClientRepository clientRepository;
    private final CategoryRepository categoryRepository;
    private final PointRepository pointRepository;

    @Autowired
    public ImprovementActionController(
        ImprovementActionRepository improvementActionRepository,
        ClientRepository clientRepository,
        CategoryRepository categoryRepository,
        PointRepository pointRepository) {

        this.improvementActionRepository = improvementActionRepository;
        this.clientRepository = clientRepository;
        this.categoryRepository = categoryRepository;
        this.pointRepository = pointRepository;
    }

    @PostMapping("/submit")
    public ResponseEntity<?> submitImprovementAction(
            @RequestParam Long clientId,
            @RequestParam Long categoryId,
            @RequestParam Long pointId,
            @RequestParam String actionDescription) {
    
        try {
            Optional<Client> client = clientRepository.findById(clientId);
            Optional<Category> category = categoryRepository.findById(categoryId);
            Optional<Point> point = pointRepository.findById(pointId);
    
            if (client.isEmpty() || category.isEmpty() || point.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Invalid IDs provided");
            }
    
            // 🔹 Create and save the improvement action
            ImprovementAction action = new ImprovementAction(client.get(), category.get(), point.get(), actionDescription);
            improvementActionRepository.save(action);
    
            return ResponseEntity.status(HttpStatus.CREATED).body("Improvement action saved successfully!");
    
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error saving improvement action: " + e.getMessage());
        }
    }

    @GetMapping("/point/{pointId}")
    public ResponseEntity<List<ImprovementAction>> getImprovementActionsByPoint(@PathVariable Long pointId) {
        return ResponseEntity.ok(improvementActionRepository.findByEvaluationPointId(pointId));
    }
}